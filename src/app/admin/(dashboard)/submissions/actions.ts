"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { ForbiddenError, SUBMISSION_ROLES, requireUser } from "@/lib/authz";

export type FollowUpState = { error?: string; ok?: string };

const followUpSchema = z.object({
  id: z.string().cuid(),
  status: z.enum(["NEW", "CONTACTED", "CLOSED", "SPAM"]),
  notes: z.string().max(20000).transform((v) => v.trim() || null),
});

/** Changes a submission's follow-up status and/or internal notes. Each change is written to the audit log. */
export async function updateSubmission(_prev: FollowUpState, form: FormData): Promise<FollowUpState> {
  let user;
  try {
    user = await requireUser(SUBMISSION_ROLES);
  } catch (e) {
    return { error: e instanceof ForbiddenError ? e.message : "Not allowed." };
  }
  const parsed = followUpSchema.safeParse({ id: form.get("id"), status: form.get("status"), notes: form.get("notes") ?? "" });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  const { id, status, notes } = parsed.data;

  const existing = await db.formSubmission.findUnique({ where: { id }, select: { status: true, notes: true } });
  if (!existing) return { error: "This submission no longer exists." };
  const statusChanged = existing.status !== status;
  const notesChanged = (existing.notes ?? null) !== notes;
  if (!statusChanged && !notesChanged) return { ok: "No changes." };

  await db.$transaction([
    db.formSubmission.update({ where: { id }, data: { status, notes } }),
    ...(statusChanged
      ? [db.auditLog.create({ data: { actorId: user.id, action: "submission.status_change", entityType: "FormSubmission", entityId: id, changes: { status: { from: existing.status, to: status } } } })]
      : []),
    ...(notesChanged
      ? [db.auditLog.create({ data: { actorId: user.id, action: "submission.notes_update", entityType: "FormSubmission", entityId: id } })]
      : []),
  ]);
  revalidatePath("/admin/submissions/", "layout");
  return { ok: statusChanged ? "Status updated." : "Notes saved." };
}

/** Permanent removal (spam clean-up or a visitor's data-deletion request). */
export async function deleteSubmission(form: FormData) {
  const user = await requireUser(SUBMISSION_ROLES);
  const id = String(form.get("id") ?? "");
  const row = await db.formSubmission.findUnique({ where: { id }, select: { form: true } });
  if (!row) redirect("/admin/submissions/");
  await db.$transaction([
    db.formSubmission.delete({ where: { id } }),
    // No personal data in the log entry: only that it happened.
    db.auditLog.create({ data: { actorId: user.id, action: "submission.delete", entityType: "FormSubmission", entityId: id, changes: { form: row.form } } }),
  ]);
  revalidatePath("/admin/submissions/", "layout");
  redirect("/admin/submissions/?deleted=1");
}
