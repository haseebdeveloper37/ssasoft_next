"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { APPLICATION_DELETE_ROLES, ForbiddenError, HR_ROLES, requireUser } from "@/lib/authz";
import { deleteResume } from "@/lib/resumes";

export type ReviewState = { error?: string; ok?: string };

const reviewSchema = z.object({
  id: z.string().cuid(),
  status: z.enum(["NEW", "REVIEWING", "SHORTLISTED", "INTERVIEW", "REJECTED", "HIRED"]),
  notes: z.string().max(20000).transform((v) => v.trim() || null),
});

/** HR changes the pipeline status and/or internal notes. Each change is written to the audit log. */
export async function reviewApplication(_prev: ReviewState, form: FormData): Promise<ReviewState> {
  let user;
  try {
    user = await requireUser(HR_ROLES);
  } catch (e) {
    return { error: e instanceof ForbiddenError ? e.message : "Not allowed." };
  }
  const parsed = reviewSchema.safeParse({ id: form.get("id"), status: form.get("status"), notes: form.get("notes") ?? "" });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  const { id, status, notes } = parsed.data;

  const existing = await db.application.findUnique({ where: { id }, select: { status: true, notes: true } });
  if (!existing) return { error: "This application no longer exists." };
  const statusChanged = existing.status !== status;
  const notesChanged = (existing.notes ?? null) !== notes;
  if (!statusChanged && !notesChanged) return { ok: "No changes." };

  await db.$transaction([
    db.application.update({ where: { id }, data: { status, notes } }),
    ...(statusChanged
      ? [db.auditLog.create({ data: { actorId: user.id, action: "application.status_change", entityType: "Application", entityId: id, changes: { status: { from: existing.status, to: status } } } })]
      : []),
    ...(notesChanged
      ? [db.auditLog.create({ data: { actorId: user.id, action: "application.notes_update", entityType: "Application", entityId: id } })]
      : []),
  ]);
  revalidatePath("/admin/applications/", "layout");
  return { ok: statusChanged ? "Status updated." : "Notes saved." };
}

/** Permanent removal (e.g. a candidate's data-deletion request). Deletes the resume file too. */
export async function deleteApplication(form: FormData) {
  const user = await requireUser(APPLICATION_DELETE_ROLES);
  const id = String(form.get("id") ?? "");
  const app = await db.application.findUnique({ where: { id }, select: { resumeKey: true, jobId: true } });
  if (!app) redirect("/admin/applications/");
  await db.$transaction([
    db.application.delete({ where: { id } }),
    // No personal data in the log entry: only that it happened.
    db.auditLog.create({ data: { actorId: user.id, action: "application.delete", entityType: "Application", entityId: id, changes: { jobId: app.jobId } } }),
  ]);
  await deleteResume(app.resumeKey);
  revalidatePath("/admin/applications/", "layout");
  redirect("/admin/applications/?deleted=1");
}
