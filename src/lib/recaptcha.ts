import "server-only";

/**
 * Server-side check of a reCAPTCHA v3 token.
 *
 * Turned on by RECAPTCHA_SECRET_KEY. Without it every submission passes (verdict "off"), so the forms keep
 * working while the keys are being set up. RECAPTCHA_MIN_SCORE (default 0.5) is the lowest score treated as
 * human: Google scores 0.0 (very likely a bot) to 1.0 (very likely a person).
 */

const SECRET = process.env.RECAPTCHA_SECRET_KEY ?? "";
const MIN_SCORE = (() => {
  const n = Number(process.env.RECAPTCHA_MIN_SCORE);
  return Number.isFinite(n) && n >= 0 && n <= 1 ? n : 0.5;
})();

export type RecaptchaVerdict =
  /** reCAPTCHA is not configured. */
  | { verdict: "off"; score: null }
  /** Human enough. */
  | { verdict: "pass"; score: number | null }
  /** Missing, invalid, reused or expired token, wrong form, or a score under the minimum. */
  | { verdict: "fail"; score: number | null; reason: string };

type SiteVerifyResponse = { success: boolean; score?: number; action?: string; hostname?: string; "error-codes"?: string[] };

export async function verifyRecaptcha(token: unknown, expectedAction: string, ip?: string | null): Promise<RecaptchaVerdict> {
  if (!SECRET) return { verdict: "off", score: null };
  if (typeof token !== "string" || token.length < 20 || token.length > 4000) {
    return { verdict: "fail", score: null, reason: "no reCAPTCHA token (script blocked, or not sent from the site)" };
  }

  let data: SiteVerifyResponse;
  try {
    const body = new URLSearchParams({ secret: SECRET, response: token });
    if (ip && ip !== "unknown" && ip !== "local") body.set("remoteip", ip);
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });
    data = (await res.json()) as SiteVerifyResponse;
  } catch (err) {
    // Google unreachable: don't lose real enquiries over it. The submission goes through unscored.
    console.error("[recaptcha] verification request failed:", err);
    return { verdict: "pass", score: null };
  }

  if (!data.success) {
    const codes = data["error-codes"] ?? [];
    if (codes.some((c) => c === "invalid-input-secret" || c === "missing-input-secret")) {
      console.error("[recaptcha] RECAPTCHA_SECRET_KEY is wrong:", codes.join(", "));
      return { verdict: "pass", score: null }; // our misconfiguration, not the visitor's fault
    }
    return { verdict: "fail", score: null, reason: `token rejected by Google (${codes.join(", ") || "unknown"})` };
  }
  const score = typeof data.score === "number" ? data.score : null;
  if (data.action !== expectedAction) {
    return { verdict: "fail", score, reason: `token was made for "${data.action ?? "?"}", not "${expectedAction}"` };
  }
  if (score !== null && score < MIN_SCORE) {
    return { verdict: "fail", score, reason: `score ${score.toFixed(1)} is under the minimum of ${MIN_SCORE}` };
  }
  return { verdict: "pass", score };
}
