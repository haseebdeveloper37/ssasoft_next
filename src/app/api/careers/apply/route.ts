import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { MailerConfigError, sendMail } from "@/lib/mailer";
import { deleteResume, ResumeError, saveResume } from "@/lib/resumes";
import { isAcceptingApplications } from "@/lib/jobs-data";
import { MAX_RESUME_BYTES, NOTICE_PERIODS, RESUME_LIMIT_LABEL, SALARY_CURRENCIES } from "@/lib/jobs";
import { SITE_URL } from "@/lib/seo";
import { verifyRecaptcha } from "@/lib/recaptcha";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ApplyResponse = { ok: boolean; message: string; fieldErrors?: Record<string, string> };
const reply = (body: ApplyResponse, status: number) => NextResponse.json(body, { status });

// In-memory rate limit: 5 applications per IP per 30 minutes (per server instance).
const WINDOW_MS = 30 * 60 * 1000;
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

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const schema = z.object({
  jobId: z.string().cuid("Invalid job."),
  name: z.string({ error: "Please enter your full name." }).trim().min(2, "Please enter your full name.").max(191),
  email: z.string({ error: "Please enter your email address." }).trim().toLowerCase().email("Please enter a valid email address.").max(254),
  phone: z.string({ error: "Please enter your phone number." }).trim().min(6, "Please enter a valid phone number.").max(50).regex(/^[+()\d\s.-]+$/, "Please enter a valid phone number."),
  totalExperience: z.coerce.number({ error: "Enter your total experience in years." }).min(0, "Can't be negative.").max(60, "Please check this value."),
  noticePeriodDays: z.coerce.number({ error: "Please choose your notice period." }).refine((n) => NOTICE_PERIODS.some((p) => p.value === n), "Please choose your notice period."),
  expectedSalary: z
    .union([z.literal(""), z.coerce.number().int("Use a whole number.").min(0).max(2_000_000_000, "Please check this value.")])
    .optional()
    .transform((v) => (v === "" || v === undefined ? null : v)),
  salaryCurrency: z.enum(SALARY_CURRENCIES).optional(),
  coverLetter: z.string().trim().max(5000, "Please keep the cover letter under 5,000 characters.").optional().transform((v) => v || null),
  consent: z.literal("yes", { error: "Please accept the privacy notice to apply." }),
});

export async function POST(req: Request) {
  if (!sameOrigin(req)) return reply({ ok: false, message: "Invalid request." }, 403);
  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_RESUME_BYTES + 100_000) return reply({ ok: false, message: `Your resume must be ${RESUME_LIMIT_LABEL} or smaller.`, fieldErrors: { resume: `Max ${RESUME_LIMIT_LABEL}.` } }, 413);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
  if (rateLimited(ip)) return reply({ ok: false, message: "Too many applications from your connection. Please try again later." }, 429);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return reply({ ok: false, message: "Invalid request." }, 400);
  }
  if (String(form.get("website") ?? "")) return reply({ ok: true, message: "Your application has been received." }, 200); // bot

  const captcha = await verifyRecaptcha(form.get("recaptchaToken"), "apply", ip);
  if (captcha.verdict === "fail") {
    console.warn("[apply] blocked by reCAPTCHA:", captcha.reason);
    return reply(
      { ok: false, message: "We couldn't confirm this application was sent by a person. Please refresh the page and try again, or email your resume to contactus@ssasoft.com." },
      403,
    );
  }

  const field = (k: string) => (typeof form.get(k) === "string" ? (form.get(k) as string) : undefined);
  const parsed = schema.safeParse({
    jobId: field("jobId"), name: field("name"), email: field("email"), phone: field("phone"),
    totalExperience: field("totalExperience"), noticePeriodDays: field("noticePeriodDays"),
    expectedSalary: field("expectedSalary") ?? "", salaryCurrency: field("salaryCurrency"),
    coverLetter: field("coverLetter"), consent: field("consent"),
  });
  const resume = form.get("resume");
  const fieldErrors: Record<string, string> = {};
  if (!parsed.success) for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
  if (!(resume instanceof File) || resume.size === 0) fieldErrors.resume = "Please attach your resume.";
  if (!parsed.success || Object.keys(fieldErrors).length) {
    return reply({ ok: false, message: Object.values(fieldErrors)[0] ?? "Please check the form.", fieldErrors }, 422);
  }
  const d = parsed.data;

  const job = await db.job.findUnique({ where: { id: d.jobId }, select: { id: true, title: true, status: true, closesAt: true } });
  if (!job || !isAcceptingApplications(job)) {
    return reply({ ok: false, message: "Sorry, this position is no longer accepting applications." }, 410);
  }

  let stored: Awaited<ReturnType<typeof saveResume>>;
  try {
    stored = await saveResume(resume as File);
  } catch (err) {
    if (err instanceof ResumeError) return reply({ ok: false, message: err.message, fieldErrors: { resume: err.message } }, 422);
    console.error("[apply] resume save failed", err);
    return reply({ ok: false, message: "We couldn't save your resume. Please try again." }, 500);
  }

  let applicationId: string;
  try {
    const app = await db.$transaction(async (tx) => {
      const created = await tx.application.create({
        data: {
          jobId: job.id,
          name: d.name,
          email: d.email,
          phone: d.phone,
          totalExperience: Math.round(d.totalExperience * 10) / 10,
          noticePeriodDays: d.noticePeriodDays,
          expectedSalary: d.expectedSalary,
          salaryCurrency: d.expectedSalary !== null ? d.salaryCurrency ?? SALARY_CURRENCIES[0] : null,
          coverLetter: d.coverLetter,
          consentAt: new Date(),
          ...stored,
        },
      });
      await tx.auditLog.create({ data: { action: "application.submit", entityType: "Application", entityId: created.id, ip: ip.slice(0, 45), userAgent: req.headers.get("user-agent")?.slice(0, 512) } });
      return created;
    });
    applicationId = app.id;
  } catch (err) {
    await deleteResume(stored.resumeKey); // never keep a file without its application
    console.error("[apply] insert failed", err);
    return reply({ ok: false, message: "Something went wrong while submitting. Please try again." }, 500);
  }

  // Emails are best-effort: the application is already saved and visible in the admin.
  const adminUrl = `${SITE_URL}/admin/applications/${applicationId}/`;
  const rows: [string, string][] = [
    ["Position", job.title],
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Experience", `${d.totalExperience} years`],
    ["Notice period", NOTICE_PERIODS.find((n) => n.value === d.noticePeriodDays)?.label ?? `${d.noticePeriodDays} days`],
    ["Expected salary", d.expectedSalary !== null ? `${d.salaryCurrency ?? ""} ${d.expectedSalary.toLocaleString()} / month` : "Not given"],
  ];
  await Promise.allSettled([
    sendMail({
      subject: `New application: ${job.title} — ${d.name}`,
      replyTo: d.email,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nThe resume is attached to the application in the dashboard (not to this email):\n${adminUrl}\n`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222"><table cellpadding="0" cellspacing="0">${rows
        .map(([k, v]) => `<tr><td style="padding:0 24px 8px 0;font-weight:bold">${k}</td><td style="padding:0 0 8px">${escapeHtml(v)}</td></tr>`)
        .join("")}</table><p><a href="${adminUrl}">Open the application and resume in the dashboard</a></p></div>`,
    }),
    sendMail({
      to: d.email,
      subject: `We received your application for ${job.title}`,
      text: `Hi ${d.name},\n\nThank you for applying for the ${job.title} position at SSA Soft. Our team will review your application and contact you if your profile matches the role.\n\nBest regards,\nSSA Soft Recruitment`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222"><p>Hi ${escapeHtml(d.name)},</p><p>Thank you for applying for the <strong>${escapeHtml(job.title)}</strong> position at SSA Soft. Our team will review your application and contact you if your profile matches the role.</p><p>Best regards,<br>SSA Soft Recruitment</p></div>`,
    }),
  ]).then((results) => {
    for (const r of results) if (r.status === "rejected") console.error("[apply] email failed:", r.reason instanceof MailerConfigError ? r.reason.message : r.reason);
  });

  return reply({ ok: true, message: `Your application for ${job.title} has been received. We've sent a confirmation to ${d.email}.` }, 201);
}
