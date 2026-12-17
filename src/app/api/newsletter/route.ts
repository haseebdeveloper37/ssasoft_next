import { NextResponse } from "next/server";
import { MailerConfigError, sendMail } from "@/lib/mailer";
import { clientIp, isRateLimited } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/forms/newsletter";
import { markSubmissionEmailed, recordSubmission, spamNote } from "@/lib/submissions-server";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { SITE_URL } from "@/lib/seo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const OK_MESSAGE = "Thanks for subscribing! We'll email you when we publish a new guide.";
const reply = (ok: boolean, message: string, status: number) => NextResponse.json({ ok, message }, { status });

/** Rejects posts from other websites. Browsers always send Origin on cross-site POSTs. */
function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * Blog newsletter sign-up. There is no mailing-list service yet, so each sign-up is emailed to the
 * team inbox (CONTACT_TO_EMAIL); swap this for a Brevo contact-list call when one is set up.
 */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply(false, "Invalid request.", 403);
  if (isRateLimited(`newsletter:${clientIp(request.headers)}`, 5, 10 * 60 * 1000)) {
    return reply(false, "Too many attempts. Please try again in a few minutes.", 429);
  }

  let json: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 8000) return reply(false, "Invalid request.", 413); // a reCAPTCHA token alone is ~2 KB
    json = JSON.parse(raw);
  } catch {
    return reply(false, "Invalid request.", 400);
  }

  const parsed = newsletterSchema.safeParse(json);
  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return reply(true, OK_MESSAGE, 200); // bot: pretend success
    return reply(false, parsed.error.issues[0]?.message ?? "Please enter a valid email address.", 422);
  }

  const { email } = parsed.data;
  const captcha = await verifyRecaptcha((json as { recaptchaToken?: unknown }).recaptchaToken, "newsletter", clientIp(request.headers));
  if (captcha.verdict === "fail") {
    // Likely a bot: keep it in the dashboard's Spam tab but don't email the team.
    await recordSubmission({ form: "NEWSLETTER", source: "blog", email, status: "SPAM", recaptchaScore: captcha.score, notes: spamNote(captcha.reason) }, request);
    return reply(true, OK_MESSAGE, 200);
  }
  // Save first, so the sign-up is kept even if the email below fails.
  const submissionId = await recordSubmission({ form: "NEWSLETTER", source: "blog", email, recaptchaScore: captcha.score }, request);
  try {
    await sendMail({
      subject: `New blog subscriber: ${email}`,
      text: `${email} subscribed to the SSA Soft blog newsletter from the blog page.\n\nAdd them to the mailing list.${
        submissionId ? `\n\nView in dashboard: ${SITE_URL}/admin/submissions/${submissionId}/` : ""
      }`,
      replyTo: email,
    });
    await markSubmissionEmailed(submissionId);
  } catch (err) {
    console.error("[newsletter] email failed:", err instanceof MailerConfigError ? err.message : err);
    if (!submissionId) return reply(false, "Sorry, we couldn't sign you up right now. Please try again later.", 502);
  }
  return reply(true, OK_MESSAGE, 200);
}
