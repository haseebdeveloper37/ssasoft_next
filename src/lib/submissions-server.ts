import "server-only";
import type { FormType } from "@prisma/client";
import { db } from "@/lib/db";
import { clientIp } from "@/lib/rate-limit";

type SubmissionInput = {
  form: FormType;
  source: string;
  email: string;
  name?: string;
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
  /** "SPAM" when reCAPTCHA flagged it: kept for review in the Spam tab, but no email is sent. */
  status?: "NEW" | "SPAM";
  recaptchaScore?: number | null;
  /** Internal note, e.g. why it was marked as spam. */
  notes?: string;
};

const clip = (v: string | null | undefined, max: number) => {
  const s = v?.trim();
  return s ? s.slice(0, max) : null;
};

/**
 * Stores a public form submission so it can be followed up in the dashboard.
 * Never throws: if the database is down the visitor's email notification should still go out,
 * so this returns null and logs instead.
 */
export async function recordSubmission(input: SubmissionInput, request: Request): Promise<string | null> {
  try {
    const ip = clientIp(request.headers);
    const row = await db.formSubmission.create({
      data: {
        form: input.form,
        source: input.source.slice(0, 50),
        email: input.email.trim().toLowerCase().slice(0, 254),
        name: clip(input.name, 100),
        phone: clip(input.phone, 50),
        company: clip(input.company, 200),
        service: clip(input.service, 100),
        message: clip(input.message, 10_000),
        status: input.status ?? "NEW",
        recaptchaScore: input.recaptchaScore ?? null,
        notes: clip(input.notes, 2000),
        pageUrl: clip(request.headers.get("referer"), 1024),
        ip: ip === "unknown" ? null : ip,
        userAgent: clip(request.headers.get("user-agent"), 512),
      },
      select: { id: true },
    });
    return row.id;
  } catch (err) {
    console.error("[submissions] could not save submission:", err);
    return null;
  }
}

/** The note stored on a submission that reCAPTCHA flagged. */
export const spamNote = (reason: string) =>
  `Marked as spam automatically by reCAPTCHA: ${reason}. No email was sent. If this is a real enquiry, change the status to New.`;

/** Marks a saved submission's notification email as sent. Never throws. */
export async function markSubmissionEmailed(id: string | null) {
  if (!id) return;
  try {
    await db.formSubmission.update({ where: { id }, data: { emailSent: true } });
  } catch (err) {
    console.error("[submissions] could not update email status:", err);
  }
}
