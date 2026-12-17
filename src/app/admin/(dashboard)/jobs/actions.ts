"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { ForbiddenError, HR_ROLES, requireUser } from "@/lib/authz";
import { renderEditorContent } from "@/lib/editor/render";
import { slugify } from "@/lib/slug";
import { jobPath } from "@/lib/jobs";

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

const optionalText = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : null));

const jobSchema = z.object({
  id: z.string().cuid().optional(),
  title: z.string().trim().min(1, "Title is required.").max(255),
  slug: z.string().trim().max(200).optional(),
  location: z.string().trim().min(1, "Location is required.").max(255),
  employmentType: z.enum(["FULL_TIME", "PART_TIME", "INTERNSHIP"]),
  workMode: z.enum(["ONSITE", "HYBRID", "REMOTE"]),
  education: optionalText(500),
  experienceYears: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? Number(v) : null))
    .refine((v) => v === null || (Number.isFinite(v) && v >= 0 && v <= 60), "Enter a number of years between 0 and 60.")
    .transform((v) => (v === null ? null : Math.round(v * 10) / 10)),
  description: z.unknown(),
  requirements: z.unknown().optional(),
  status: z.enum(["DRAFT", "OPEN", "CLOSED"]),
  closesAt: z.string().datetime({ offset: true }).nullable().optional(),
  seo: z
    .object({
      title: optionalText(255),
      description: optionalText(500),
      noindex: z.boolean().default(false),
    })
    .prefault({ noindex: false }),
});

export type JobInput = z.input<typeof jobSchema>;

function fail(err: unknown): { ok: false; error: string } {
  if (err instanceof ForbiddenError) return { ok: false, error: err.message };
  console.error("[admin/jobs]", err);
  return { ok: false, error: "Something went wrong while saving. Please try again." };
}

async function uniqueJobSlug(tx: Prisma.TransactionClient, base: string, exceptId?: string) {
  let slug = base.slice(0, 190);
  for (let i = 2; await tx.job.findFirst({ where: { slug, NOT: exceptId ? { id: exceptId } : undefined }, select: { id: true } }); i++) {
    slug = `${base.slice(0, 190)}-${i}`;
  }
  return slug;
}

/** Empty editor documents are stored as null for the optional requirements field. */
function hasText(r: ReturnType<typeof renderEditorContent>) {
  return Boolean(r.text) || r.html.includes("<img");
}

export async function saveJob(input: JobInput): Promise<ActionResult<{ id: string; slug: string }>> {
  try {
    const user = await requireUser(HR_ROLES);
    const parsed = jobSchema.safeParse(input);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[issue.path.join(".")] ??= issue.message;
      return { ok: false, error: "Please fix the highlighted fields.", fieldErrors };
    }
    const data = parsed.data;

    let description, requirements;
    try {
      description = renderEditorContent(data.description);
      requirements = data.requirements ? renderEditorContent(data.requirements) : null;
    } catch (err) {
      console.error("[admin] editor content rejected:", err);
      return { ok: false, error: `The job description could not be read (${err instanceof Error ? err.message : "unknown reason"}).` };
    }
    if (data.status === "OPEN" && !hasText(description)) {
      return { ok: false, error: "Add a job description before opening the position.", fieldErrors: { description: "Description is required to open the job." } };
    }

    const closesAt = data.closesAt ? new Date(data.closesAt) : null;
    if (data.status === "OPEN" && closesAt && closesAt <= new Date()) {
      return { ok: false, error: "The closing date is in the past.", fieldErrors: { closesAt: "Pick a future date, or clear it." } };
    }

    const result = await db.$transaction(async (tx) => {
      const existing = data.id ? await tx.job.findUnique({ where: { id: data.id } }) : null;
      if (data.id && !existing) throw new ForbiddenError("This job no longer exists.");
      if (existing?.trashedAt) throw new ForbiddenError("This job is in the Trash. Restore it before editing.");

      const slug = await uniqueJobSlug(tx, slugify(data.slug || data.title) || "job", existing?.id);
      const fields = {
        title: data.title,
        slug,
        location: data.location,
        employmentType: data.employmentType,
        workMode: data.workMode,
        education: data.education,
        experienceYears: data.experienceYears,
        description: description.json as Prisma.InputJsonValue,
        // Prisma.DbNull stores SQL NULL in the optional Json column.
        requirements: requirements && hasText(requirements) ? (requirements.json as Prisma.InputJsonValue) : Prisma.DbNull,
        status: data.status,
        // datePosted for search engines: set when first opened, never moved afterwards.
        postedAt: data.status === "OPEN" ? existing?.postedAt ?? new Date() : existing?.postedAt ?? null,
        closesAt,
      };

      const job = existing
        ? await tx.job.update({ where: { id: existing.id }, data: fields })
        : await tx.job.create({ data: { ...fields, createdById: user.id } });

      const seo = data.seo;
      if (seo.title || seo.description || seo.noindex) {
        const seoFields = { title: seo.title, description: seo.description, noindex: seo.noindex };
        await tx.seo.upsert({ where: { jobId: job.id }, update: seoFields, create: { ...seoFields, jobId: job.id } });
      } else {
        await tx.seo.deleteMany({ where: { jobId: job.id } });
      }

      const action = !existing ? "job.create" : existing.status !== job.status ? "job.status_change" : "job.update";
      await tx.auditLog.create({
        data: {
          actorId: user.id, action, entityType: "Job", entityId: job.id,
          changes: existing && existing.status !== job.status ? { status: { from: existing.status, to: job.status } } : undefined,
        },
      });
      return { id: job.id, slug: job.slug, oldSlug: existing?.slug };
    });

    revalidateCareers(result.slug, result.oldSlug);
    return { ok: true, data: { id: result.id, slug: result.slug } };
  } catch (err) {
    return fail(err);
  }
}

function revalidateCareers(slug: string, oldSlug?: string) {
  revalidatePath("/admin/jobs/");
  revalidatePath("/careers/");
  revalidatePath(jobPath(slug));
  if (oldSlug && oldSlug !== slug) revalidatePath(jobPath(oldSlug));
  revalidatePath("/sitemap.xml");
}

/**
 * Moves a job to the Trash. It becomes a draft (so it leaves the careers page and sitemap and stops
 * accepting applications) and remembers its status so Restore can put it back.
 */
export async function trashJob(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(HR_ROLES);
    const job = await db.job.findUnique({ where: { id } });
    if (!job) return { ok: false, error: "This job no longer exists." };
    if (job.trashedAt) return { ok: true, data: undefined };
    await db.$transaction([
      db.job.update({ where: { id }, data: { trashedAt: new Date(), statusBeforeTrash: job.status, status: "DRAFT" } }),
      db.auditLog.create({
        data: { actorId: user.id, action: "job.trash", entityType: "Job", entityId: id, changes: { status: { from: job.status, to: "DRAFT" } } },
      }),
    ]);
    revalidateCareers(job.slug);
    return { ok: true, data: undefined };
  } catch (err) {
    return fail(err);
  }
}

/** Takes a job out of the Trash with the status it had before. */
export async function restoreJob(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(HR_ROLES);
    const job = await db.job.findUnique({ where: { id } });
    if (!job) return { ok: false, error: "This job no longer exists." };
    if (!job.trashedAt) return { ok: true, data: undefined };
    const status = job.statusBeforeTrash ?? "DRAFT";
    await db.$transaction([
      db.job.update({
        where: { id },
        data: { trashedAt: null, statusBeforeTrash: null, status, ...(status === "OPEN" && !job.postedAt ? { postedAt: new Date() } : {}) },
      }),
      db.auditLog.create({
        data: { actorId: user.id, action: "job.restore", entityType: "Job", entityId: id, changes: { status: { from: job.status, to: status } } },
      }),
    ]);
    revalidateCareers(job.slug);
    return { ok: true, data: undefined };
  } catch (err) {
    return fail(err);
  }
}

/** Permanently deletes a job that is already in the Trash. Jobs with applications are kept (the applications belong to them). */
export async function deleteJob(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(HR_ROLES);
    const job = await db.job.findUnique({ where: { id }, include: { _count: { select: { applications: true } } } });
    if (!job) return { ok: true, data: undefined };
    if (!job.trashedAt) return { ok: false, error: "Move the job to the Trash first, then delete it from there." };
    if (job._count.applications > 0) {
      return { ok: false, error: `This job has ${job._count.applications} application(s), so it can't be permanently deleted. It can stay in the Trash, where it is hidden from the site.` };
    }
    await db.$transaction([
      db.job.delete({ where: { id } }), // cascades to its Seo row
      db.auditLog.create({ data: { actorId: user.id, action: "job.delete", entityType: "Job", entityId: id, changes: { title: job.title, slug: job.slug } } }),
    ]);
    revalidateCareers(job.slug);
    return { ok: true, data: undefined };
  } catch (err) {
    return fail(err);
  }
}
