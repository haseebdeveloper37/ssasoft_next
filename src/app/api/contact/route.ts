import { NextResponse } from "next/server";
import { MailerConfigError, sendMail } from "@/lib/mailer";
import { contactSchema, type ContactResponse } from "@/lib/forms/contact";
import { markSubmissionEmailed, recordSubmission, spamNote } from "@/lib/submissions-server";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { SITE_URL } from "@/lib/seo";

export const runtime = "nodejs"; // nodemailer needs Node APIs
export const dynamic = "force-dynamic";

// Basic in-memory rate limit: 5 submissions per IP per 10 minutes.
// (Per server instance — good enough to stop casual abuse.)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function reply(body: ContactResponse, status: number) {
  return NextResponse.json(body, { status });
}

const MAX_BODY_BYTES = 10_000; // the largest legitimate submission is ~3 KB

/** Rejects posts from other websites. Browsers always send Origin on cross-site POSTs. */
function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients; still subject to validation and rate limit
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply({ ok: false, message: "Invalid request." }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return reply({ ok: false, message: "Invalid request." }, 415);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
  if (rateLimited(ip)) {
    return reply({ ok: false, message: "Too many submissions. Please try again in a few minutes." }, 429);
  }

  let json: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return reply({ ok: false, message: "Your message is too long." }, 413);
    json = JSON.parse(raw);
  } catch {
    return reply({ ok: false, message: "Invalid request." }, 400);
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (key === "website") return reply({ ok: true, message: "Thank you! Your message has been sent." }, 200); // bot: pretend success
      fieldErrors[key] ??= issue.message;
    }
    return reply({ ok: false, message: Object.values(fieldErrors)[0] ?? "Please check the form and try again.", fieldErrors }, 422);
  }

  const d = parsed.data;
  const captcha = await verifyRecaptcha((json as { recaptchaToken?: unknown }).recaptchaToken, "contact", ip);
  const fields = { form: "CONTACT" as const, source: d.source, name: d.name, email: d.email, phone: d.phone, company: d.company, service: d.service, message: d.message };

  if (captcha.verdict === "fail") {
    // Likely a bot: keep it in the dashboard's Spam tab (in case it's a real person) but don't email the team.
    await recordSubmission({ ...fields, status: "SPAM", recaptchaScore: captcha.score, notes: spamNote(captcha.reason) }, request);
    return reply({ ok: true, message: "Thank you! Your message has been sent. We'll get back to you shortly." }, 200);
  }

  // Save first, so the lead is kept even if the email below fails.
  const submissionId = await recordSubmission({ ...fields, recaptchaScore: captcha.score }, request);

  const rows: [string, string][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ...(d.company ? ([["Company", d.company]] as [string, string][]) : []),
    ["Service", d.service],
  ];

  const dashboardUrl = submissionId ? `${SITE_URL}/admin/submissions/${submissionId}/` : null;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${d.message}\n${dashboardUrl ? `\nView in dashboard: ${dashboardUrl}\n` : ""}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">
<table cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:0 24px 10px 0;font-weight:bold;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:0 0 10px;vertical-align:top">${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
<p style="margin:8px 0 6px;font-weight:bold">Message</p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(d.message)}</p>${
    dashboardUrl ? `\n<p style="margin:18px 0 0"><a href="${escapeHtml(dashboardUrl)}">View in dashboard</a></p>` : ""
  }</div>`;

  try {
    await sendMail({
      subject: "New Lead From SSA Soft",
      text,
      html,
      replyTo: d.email,
    });
    await markSubmissionEmailed(submissionId);
  } catch (err) {
    console.error("[contact] email failed:", err instanceof MailerConfigError ? err.message : err);
    // The lead is saved in the dashboard (flagged "email not sent"), so the visitor doesn't need to resend.
    if (!submissionId) {
      return reply(
        { ok: false, message: "Sorry, we couldn't send your message right now. Please try again or email us at contactus@ssasoft.com." },
        500,
      );
    }
  }

  return reply({ ok: true, message: "Thank you! Your message has been sent. We'll get back to you shortly." }, 200);
}
