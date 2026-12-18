"use server";

import { AuthError } from "next-auth";
import { cookies, headers } from "next/headers";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import { db } from "@/lib/db";
import { sendLoginCodeEmail } from "@/lib/account-emails";
import { clientIp, isRateLimited } from "@/lib/rate-limit";
import { verifyRecaptcha } from "@/lib/recaptcha";
import {
  CHALLENGE_COOKIE,
  CODE_TTL_MINUTES,
  LOCK_MINUTES,
  checkPassword,
  maskEmail,
  resendCode,
  startChallenge,
  twoFactorEnabled,
} from "@/lib/login";

export type LoginState = {
  /** "code" once the password was right and a code has been emailed. */
  step?: "password" | "code";
  /** Masked address the code went to. */
  sentTo?: string;
  error?: string;
  notice?: string;
};

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(200),
});

const LOCKED = `Too many failed attempts. Try again in ${LOCK_MINUTES} minutes.`;
const BAD_LOGIN = "Incorrect email or password.";

/** One action for the whole sign-in form; the button pressed decides what it does. */
export async function login(prev: LoginState, form: FormData): Promise<LoginState> {
  switch (form.get("intent")) {
    case "code":
      return submitCode(prev, form);
    case "resend":
      return resend(prev);
    case "cancel":
      (await cookies()).delete({ name: CHALLENGE_COOKIE, path: "/admin" });
      return {};
    default:
      return submitPassword(form);
  }
}

async function submitPassword(form: FormData): Promise<LoginState> {
  const h = await headers();
  const ip = clientIp(h);
  if (isRateLimited(`login:ip:${ip}`, 20, 15 * 60_000)) return { error: "Too many sign-in attempts from your network. Please wait 15 minutes." };

  const captcha = await verifyRecaptcha(form.get("recaptchaToken"), "login", ip);
  if (captcha.verdict === "fail") {
    console.warn(`[login] reCAPTCHA refused a sign-in from ${ip}: ${captcha.reason}`);
    return { error: "We couldn't confirm this sign-in came from a person. Reload the page and try again." };
  }

  const email = String(form.get("email") ?? "");
  const password = String(form.get("password") ?? "");

  if (!twoFactorEnabled()) {
    try {
      await signIn("credentials", { email, password, redirectTo: "/admin/" });
      return {};
    } catch (err) {
      // signIn() redirects by throwing; that must be re-thrown, not treated as a failure.
      if (err instanceof AuthError) return { error: authErrorCode(err) === "locked" ? LOCKED : BAD_LOGIN };
      throw err;
    }
  }

  // Two-factor: check the password here, then email a code. Signing in happens when the code is entered.
  const parsed = credentialsSchema.safeParse({ email, password });
  if (!parsed.success) return { error: BAD_LOGIN };
  const check = await checkPassword(parsed.data.email, parsed.data.password);
  if (check.status === "locked") return { error: LOCKED };
  if (check.status !== "ok") return { error: BAD_LOGIN };
  const { user } = check;

  const challenge = await startChallenge(user.id, ip);
  if (challenge.status === "rate_limited") return { error: "Too many sign-in codes requested. Please wait 15 minutes and try again." };

  try {
    await sendLoginCodeEmail(user, challenge.code, CODE_TTL_MINUTES);
  } catch (err) {
    console.error("[login] sign-in code email failed:", err);
    return { error: "We couldn't send your sign-in code email. Please try again in a minute, or ask an administrator." };
  }
  await db.auditLog.create({
    data: { actorId: user.id, action: "auth.2fa_sent", entityType: "User", entityId: user.id, ip, userAgent: h.get("user-agent")?.slice(0, 512) },
  });

  (await cookies()).set(CHALLENGE_COOKIE, challenge.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 30 * 60, // the server-side expiry (10 minutes per code) is what counts
  });
  return { step: "code", sentTo: maskEmail(user.email) };
}

async function submitCode(prev: LoginState, form: FormData): Promise<LoginState> {
  const jar = await cookies();
  const token = jar.get(CHALLENGE_COOKIE)?.value;
  if (!token) return { error: "Your sign-in timed out. Please sign in again." };

  const ip = clientIp(await headers());
  if (isRateLimited(`login-code:ip:${ip}`, 30, 15 * 60_000)) {
    return { ...prev, step: "code", notice: undefined, error: "Too many attempts from your network. Please wait 15 minutes." };
  }

  const code = String(form.get("code") ?? "").replace(/\s+/g, "");
  if (!/^\d{6}$/.test(code)) return { ...prev, step: "code", notice: undefined, error: "Enter the 6-digit code from the email." };

  try {
    await signIn("credentials", { challenge: token, code, redirectTo: "/admin/" });
    return {};
  } catch (err) {
    if (!(err instanceof AuthError)) {
      jar.delete({ name: CHALLENGE_COOKIE, path: "/admin" }); // signed in: the redirect is on its way
      throw err;
    }
    switch (authErrorCode(err)) {
      case "wrong_code":
        return { ...prev, step: "code", notice: undefined, error: "That code isn't right. Check the latest email and try again." };
      case "too_many_codes":
        jar.delete({ name: CHALLENGE_COOKIE, path: "/admin" });
        return { error: "Too many wrong codes. Please sign in again to get a new code." };
      default:
        jar.delete({ name: CHALLENGE_COOKIE, path: "/admin" });
        return { error: "That code has expired. Please sign in again to get a new one." };
    }
  }
}

async function resend(prev: LoginState): Promise<LoginState> {
  const jar = await cookies();
  const token = jar.get(CHALLENGE_COOKIE)?.value;
  const result = token ? await resendCode(token) : ({ status: "expired" } as const);
  switch (result.status) {
    case "expired":
      jar.delete({ name: CHALLENGE_COOKIE, path: "/admin" });
      return { error: "Your sign-in timed out. Please sign in again." };
    case "too_many":
      return { ...prev, step: "code", notice: undefined, error: "No more codes can be sent for this sign-in. Use the latest code, or start again." };
    case "too_soon":
      return { ...prev, step: "code", notice: undefined, error: `Please wait ${result.seconds} seconds before asking for another code.` };
  }

  try {
    await sendLoginCodeEmail(result.user, result.code, CODE_TTL_MINUTES);
  } catch (err) {
    console.error("[login] sign-in code email failed:", err);
    return { ...prev, step: "code", notice: undefined, error: "We couldn't send the email. Please try again in a minute." };
  }
  const h = await headers();
  await db.auditLog.create({
    data: { actorId: result.user.id, action: "auth.2fa_sent", entityType: "User", entityId: result.user.id, ip: clientIp(h), userAgent: h.get("user-agent")?.slice(0, 512) },
  });
  return { step: "code", sentTo: prev.sentTo ?? maskEmail(result.user.email), notice: "We've sent a new code. Earlier codes no longer work." };
}

const authErrorCode = (err: AuthError) => (err as AuthError & { code?: string }).code;

export async function logout() {
  await signOut({ redirectTo: "/admin/login/" });
}
