import type { FormType, Prisma, SubmissionStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { ForbiddenError, SUBMISSION_ROLES, requireUser } from "@/lib/authz";
import { FORM_TYPES, SUBMISSION_STATUSES, formLabel, sourceLabel, statusLabel } from "@/lib/submissions";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_ROWS = 10_000;

/** One CSV cell. Quotes it, and neutralises leading = + - @ so spreadsheets don't run it as a formula. */
const cell = (v: unknown) => {
  let s = v === null || v === undefined ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

/** CSV download of the submissions list, using the same filters as the dashboard page. */
export async function GET(request: Request) {
  try {
    await requireUser(SUBMISSION_ROLES);
  } catch (e) {
    return new Response(e instanceof ForbiddenError ? e.message : "Not allowed.", { status: 403 });
  }

  const sp = new URL(request.url).searchParams;
  const status = SUBMISSION_STATUSES.find((s) => s.value === sp.get("status"))?.value as SubmissionStatus | undefined;
  const form = FORM_TYPES.find((f) => f.value === sp.get("form"))?.value as FormType | undefined;
  const q = sp.get("q")?.trim().slice(0, 100);

  const where: Prisma.FormSubmissionWhereInput = {
    status: status ?? { not: "SPAM" },
    ...(form ? { form } : {}),
    ...(q
      ? { OR: [{ name: { contains: q } }, { email: { contains: q.toLowerCase() } }, { phone: { contains: q } }, { company: { contains: q } }] }
      : {}),
  };
  const rows = await db.formSubmission.findMany({ where, orderBy: { createdAt: "desc" }, take: MAX_ROWS });

  const header = ["Received", "Form", "Status", "Name", "Email", "Phone", "Company", "Service", "Message", "Sent from", "Page URL", "Email sent", "reCAPTCHA score", "Notes"];
  const lines = rows.map((r) =>
    [
      r.createdAt.toISOString(), formLabel(r.form), statusLabel(r.status), r.name, r.email, r.phone, r.company, r.service,
      r.message, sourceLabel(r.source), r.pageUrl, r.emailSent ? "Yes" : "No", r.recaptchaScore?.toFixed(1) ?? "", r.notes,
    ].map(cell).join(","),
  );
  const csv = `﻿${[header.map(cell).join(","), ...lines].join("\r\n")}\r\n`; // BOM so Excel reads UTF-8

  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="form-submissions-${stamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
