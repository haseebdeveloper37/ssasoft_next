import "server-only";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import type { User } from "@prisma/client";
import { db } from "@/lib/db";

// ─── Password check (step 1) ──────────────────────────────────────────────────

const MAX_FAILED_LOGINS = 5;
export const LOCK_MINUTES = 15;
let dummyHash: string | undefined;

export type PasswordCheck = { status: "ok"; user: User } | { status: "locked" } | { status: "invalid" };

/** Checks email + password, counting failures and locking the account for 15 minutes after 5 in a row. */
export async function checkPassword(email: string, password: string): Promise<PasswordCheck> {
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !user.active) {
    // Spend the same time as a real check so response timing doesn't reveal which emails exist.
    dummyHash ??= await bcrypt.hash("not-a-real-password", 12);
    await bcrypt.compare(password, dummyHash);
    return { status: "invalid" };
  }
  if (user.lockedUntil && user.lockedUntil > new Date()) return { status: "locked" };

  if (!(await bcrypt.compare(password, user.passwordHash))) {
    const failed = user.failedLoginCount + 1;
    await db.user.update({
      where: { id: user.id },
      data: {
        failedLoginCount: failed >= MAX_FAILED_LOGINS ? 0 : failed,
        lockedUntil: failed >= MAX_FAILED_LOGINS ? new Date(Date.now() + LOCK_MINUTES * 60_000) : null,
      },
    });
    await db.auditLog.create({ data: { actorId: user.id, action: "auth.login_failed", entityType: "User", entityId: user.id } });
    return { status: "invalid" };
  }
  return { status: "ok", user };
}

/** Records a completed sign-in. */
export function markSignedIn(userId: string) {
  return db.user.update({ where: { id: userId }, data: { failedLoginCount: 0, lockedUntil: null, lastLoginAt: new Date() } });
}

// ─── Emailed sign-in code (step 2) ────────────────────────────────────────────

/**
 * Whether dashboard sign-in needs the emailed code. ADMIN_LOGIN_2FA=on/off decides; when it is not set,
 * the code is required in production (`next build` + `next start`) and skipped in `next dev` on localhost.
 */
export function twoFactorEnabled() {
  const v = (process.env.ADMIN_LOGIN_2FA ?? "").trim().toLowerCase();
  if (["on", "true", "1"].includes(v)) return true;
  if (["off", "false", "0"].includes(v)) return false;
  return process.env.NODE_ENV === "production";
}

export const CHALLENGE_COOKIE = "adm_login_challenge";
export const CODE_TTL_MINUTES = 10;
/** Wrong codes allowed per emailed code before the whole sign-in has to start again. */
const MAX_CODE_ATTEMPTS = 5;
/** Emails per sign-in attempt (the first + resends). */
const MAX_SENDS = 4;
export const RESEND_COOLDOWN_SECONDS = 30;
/** Sign-in attempts (correct password) per user in 15 minutes, so a leaked password can't flood the mailbox. */
const MAX_CHALLENGES_PER_WINDOW = 5;

const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");
const TOKEN_FORMAT = /^[A-Za-z0-9_-]{43}$/;
const CODE_FORMAT = /^\d{6}$/;

function codeHash(challengeToken: string, code: string) {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not set");
  return crypto.createHmac("sha256", secret).update(`${sha256(challengeToken)}:${code}`).digest("hex");
}

const newCode = () => crypto.randomInt(0, 1_000_000).toString().padStart(6, "0");

/** Starts step 2 for a user whose password was right. Returns the cookie token and the code to email. */
export async function startChallenge(userId: string, ip: string | null) {
  const since = new Date(Date.now() - 15 * 60_000);
  const recent = await db.loginChallenge.count({ where: { userId, createdAt: { gte: since } } });
  if (recent >= MAX_CHALLENGES_PER_WINDOW) return { status: "rate_limited" as const };

  const token = crypto.randomBytes(32).toString("base64url");
  const code = newCode();
  await db.$transaction([
    // Only the newest sign-in attempt stays usable; old rows are kept for the rate limit until they're a day old.
    db.loginChallenge.updateMany({ where: { userId, usedAt: null }, data: { expiresAt: new Date() } }),
    db.loginChallenge.deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 24 * 60 * 60_000) } } }),
    db.loginChallenge.create({
      data: {
        userId,
        tokenHash: sha256(token),
        codeHash: codeHash(token, code),
        expiresAt: new Date(Date.now() + CODE_TTL_MINUTES * 60_000),
        ip: ip?.slice(0, 45) ?? null,
      },
    }),
  ]);
  return { status: "ok" as const, token, code };
}

async function findOpenChallenge(token: string) {
  if (!TOKEN_FORMAT.test(token)) return null;
  const c = await db.loginChallenge.findUnique({
    where: { tokenHash: sha256(token) },
    include: { user: { select: { id: true, name: true, email: true, active: true } } },
  });
  if (!c || c.usedAt || c.expiresAt <= new Date() || !c.user.active) return null;
  return c;
}

/** The user waiting for a code, if the cookie's sign-in attempt is still open. */
export async function pendingChallengeUser(token: string) {
  return (await findOpenChallenge(token))?.user ?? null;
}

export type ResendResult =
  | { status: "ok"; code: string; user: { id: string; name: string; email: string } }
  | { status: "expired" }
  | { status: "too_soon"; seconds: number }
  | { status: "too_many" };

/** A new code for the same sign-in attempt. The old code stops working and the wrong-code count starts again. */
export async function resendCode(token: string): Promise<ResendResult> {
  const c = await findOpenChallenge(token);
  if (!c) return { status: "expired" };
  if (c.sends >= MAX_SENDS) return { status: "too_many" };
  const wait = Math.ceil((c.lastSentAt.getTime() + RESEND_COOLDOWN_SECONDS * 1000 - Date.now()) / 1000);
  if (wait > 0) return { status: "too_soon", seconds: wait };

  const code = newCode();
  // Conditional update so two clicks at once can't both pass the checks above.
  const { count } = await db.loginChallenge.updateMany({
    where: { id: c.id, usedAt: null, sends: c.sends },
    data: {
      codeHash: codeHash(token, code),
      attempts: 0,
      sends: { increment: 1 },
      lastSentAt: new Date(),
      expiresAt: new Date(Date.now() + CODE_TTL_MINUTES * 60_000),
    },
  });
  if (count !== 1) return { status: "too_soon", seconds: RESEND_COOLDOWN_SECONDS };
  return { status: "ok", code, user: c.user };
}

export type CodeCheck = { status: "ok"; userId: string } | { status: "wrong" } | { status: "expired" } | { status: "too_many" };

/** Checks the code and, if right, uses up the sign-in attempt so it can't be replayed. */
export async function verifyCode(token: string, rawCode: string): Promise<CodeCheck> {
  const code = rawCode.replace(/\s+/g, "");
  const c = await findOpenChallenge(token);
  if (!c) return { status: "expired" };
  if (c.attempts >= MAX_CODE_ATTEMPTS) return { status: "too_many" };

  const expected = Buffer.from(c.codeHash, "hex");
  const actual = Buffer.from(codeHash(token, CODE_FORMAT.test(code) ? code : "------"), "hex");
  const match = CODE_FORMAT.test(code) && crypto.timingSafeEqual(expected, actual);

  if (!match) {
    // Counted with a conditional update, so parallel guesses can't exceed the limit.
    const { count } = await db.loginChallenge.updateMany({
      where: { id: c.id, usedAt: null, attempts: { lt: MAX_CODE_ATTEMPTS } },
      data: { attempts: { increment: 1 } },
    });
    await db.auditLog.create({ data: { actorId: c.userId, action: "auth.2fa_failed", entityType: "User", entityId: c.userId } });
    if (count !== 1 || c.attempts + 1 >= MAX_CODE_ATTEMPTS) return { status: "too_many" };
    return { status: "wrong" };
  }

  const { count } = await db.loginChallenge.updateMany({
    where: { id: c.id, usedAt: null, codeHash: c.codeHash, attempts: { lt: MAX_CODE_ATTEMPTS } },
    data: { usedAt: new Date() },
  });
  if (count !== 1) return { status: "expired" };
  return { status: "ok", userId: c.userId };
}

/** "h•••b@gmail.com": enough to recognise the mailbox without printing the whole address. */
export function maskEmail(email: string) {
  const [local, domain] = email.split("@");
  if (!domain) return email;
  const shown = local.length <= 2 ? local[0] : `${local[0]}•••${local[local.length - 1]}`;
  return `${shown}@${domain}`;
}
