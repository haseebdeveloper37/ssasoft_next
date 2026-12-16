import "server-only";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import type { Prisma, UserTokenType } from "@prisma/client";
import { db } from "@/lib/db";
import { SITE_URL } from "@/lib/seo";
import { MIN_PASSWORD_LENGTH } from "@/lib/roles";

const BCRYPT_ROUNDS = 12;

/** bcrypt ignores everything after 72 bytes, so longer passwords are refused rather than silently cut. */
export const passwordSchema = z
  .string({ required_error: "Enter a password." })
  .min(MIN_PASSWORD_LENGTH, `Use at least ${MIN_PASSWORD_LENGTH} characters.`)
  .refine((p) => Buffer.byteLength(p, "utf8") <= 72, "Use at most 72 characters.");

export const hashPassword = (password: string) => bcrypt.hash(password, BCRYPT_ROUNDS);
export const verifyPassword = (password: string, hash: string) => bcrypt.compare(password, hash);

/** A hash nobody knows the password for: invited users have it until they choose their own. */
export const unusablePasswordHash = () => hashPassword(crypto.randomBytes(32).toString("hex"));

// ─── One-time links (password reset, invitation) ──────────────────────────────
// Only a SHA-256 of the token is stored, so a database leak can't be used to take over accounts.

export const TOKEN_TTL_MS: Record<UserTokenType, number> = {
  PASSWORD_RESET: 60 * 60 * 1000, // 1 hour
  INVITE: 7 * 24 * 60 * 60 * 1000, // 7 days
};

const sha256 = (s: string) => crypto.createHash("sha256").update(s).digest("hex");
const TOKEN_FORMAT = /^[A-Za-z0-9_-]{43}$/; // 32 random bytes, base64url

/** Creates a token and cancels any unused one of the same type, so only the newest link works. */
export async function issueUserToken(tx: Prisma.TransactionClient, userId: string, type: UserTokenType) {
  await tx.userToken.deleteMany({ where: { userId, type, usedAt: null } });
  const raw = crypto.randomBytes(32).toString("base64url");
  await tx.userToken.create({
    data: { userId, type, tokenHash: sha256(raw), expiresAt: new Date(Date.now() + TOKEN_TTL_MS[type]) },
  });
  return raw;
}

/** The token row if the link is still usable (unused, not expired, account active), else null. */
export async function findUsableToken(raw: string, client: Prisma.TransactionClient = db) {
  if (!TOKEN_FORMAT.test(raw)) return null;
  const token = await client.userToken.findUnique({
    where: { tokenHash: sha256(raw) },
    include: { user: { select: { id: true, name: true, email: true, active: true } } },
  });
  if (!token || token.usedAt || token.expiresAt <= new Date() || !token.user.active) return null;
  return token;
}

export const passwordLink = (raw: string) => `${SITE_URL}/admin/reset-password/?token=${raw}`;
