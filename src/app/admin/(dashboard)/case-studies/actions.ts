"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ContentStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { CASE_STUDY_ROLES, ForbiddenError, requireUser } from "@/lib/authz";
import { slugify } from "@/lib/slug";
import { caseStudyContentSchema } from "@/lib/case-studies/content";
import { CASE_STUDIES_PATH, caseStudyPath } from "@/lib/case-studies/data";

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

const optionalText = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : null));

const caseStudySchema = z.object({
  id: z.string().cuid().optional(),
  title: z.string().trim().min(1, "Title is required.").max(255),
  slug: z.string().trim().max(200).optional(),
  summary: optionalText(1000),
  clientName: z.string().trim().min(1, "Client name is required.").max(255),
  industryName: optionalText(191),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().min(-9999).max(9999).default(0),
  featuredImageId: z.string().cuid().nullable().optional(),
  featuredImageAlt: optionalText(500),
  content: caseStudyContentSchema,
  seo: z
    .object({
      title: optionalText(255),
      description: optionalText(500),
      noindex: z.boolean().default(false),
    })
    .prefault({ noindex: false }),
});

export type CaseStudyInput = z.input<typeof caseStudySchema>;

function fail(err: unknown): { ok: false; error: string } {
  if (err instanceof ForbiddenError) return { ok: false, error: err.message };
  console.error("[admin/case-studies]", err);
  return { ok: false, error: "Something went wrong while saving. Please try again." };
}

function revalidateCaseStudy(slug: string, oldSlug?: string) {
  revalidatePath("/admin/case-studies/");
  revalidatePath(CASE_STUDIES_PATH);
  revalidatePath(caseStudyPath(slug));
  if (oldSlug && oldSlug !== slug) revalidatePath(caseStudyPath(oldSlug));
  revalidatePath("/sitemap.xml");
}

async function uniqueSlug(tx: Prisma.TransactionClient, base: string, exceptId?: string) {
  let slug = base.slice(0, 190);
  for (let i = 2; await tx.caseStudy.findFirst({ where: { slug, NOT: exceptId ? { id: exceptId } : undefined }, select: { id: true } }); i++) {
    slug = `${base.slice(0, 190)}-${i}`;
  }
  return slug;
}

export async function saveCaseStudy(input: CaseStudyInput): Promise<ActionResult<{ id: string; slug: string }>> {
  try {
    const user = await requireUser(CASE_STUDY_ROLES);
    const parsed = caseStudySchema.safeParse(input);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[issue.path.join(".")] ??= issue.message;
      const first = parsed.error.issues[0];
      return { ok: false, error: `Please fix the highlighted fields${first ? ` (${first.path.join(" › ")}: ${first.message})` : ""}.`, fieldErrors };
    }
    const data = parsed.data;
    if (data.status === "PUBLISHED" && !data.content.hero.intro && !data.summary) {
      return { ok: false, error: "Add a hero intro or a card summary before publishing.", fieldErrors: { summary: "Required to publish." } };
    }

    const result = await db.$transaction(async (tx) => {
      const existing = data.id ? await tx.caseStudy.findUnique({ where: { id: data.id } }) : null;
      if (data.id && !existing) throw new ForbiddenError("This case study no longer exists.");
      if (existing?.trashedAt) throw new ForbiddenError("This case study is in the Trash. Restore it before editing.");

      const slug = await uniqueSlug(tx, slugify(data.slug || data.title) || "case-study", existing?.id);

      // Industry: typed by name, created on first use (it drives the archive filter tabs).
      let industryId: string | null = null;
      if (data.industryName) {
        const industrySlug = slugify(data.industryName);
        if (industrySlug) {
          const industry = await tx.industry.upsert({
            where: { slug: industrySlug },
            update: {},
            create: { name: data.industryName, slug: industrySlug },
            select: { id: true },
          });
          industryId = industry.id;
        }
      }

      if (data.featuredImageId) {
        const media = await tx.media.findUnique({ where: { id: data.featuredImageId }, select: { id: true } });
        if (!media) throw new ForbiddenError("The featured image no longer exists. Please upload it again.");
        if (data.featuredImageAlt !== undefined) await tx.media.update({ where: { id: media.id }, data: { alt: data.featuredImageAlt } });
      }

      const status = data.status as ContentStatus;
      const fields = {
        title: data.title,
        slug,
        summary: data.summary,
        clientName: data.clientName,
        industryId,
        content: data.content as Prisma.InputJsonValue,
        featuredImageId: data.featuredImageId ?? null,
        status,
        featured: data.featured,
        sortOrder: data.sortOrder,
        publishedAt: status === "PUBLISHED" ? existing?.publishedAt ?? new Date() : existing?.publishedAt ?? null,
      };
      const cs = existing
        ? await tx.caseStudy.update({ where: { id: existing.id }, data: fields })
        : await tx.caseStudy.create({ data: { ...fields, createdById: user.id } });

      const seo = data.seo;
      if (seo.title || seo.description || seo.noindex) {
        const seoFields = { title: seo.title, description: seo.description, noindex: seo.noindex };
        await tx.seo.upsert({ where: { caseStudyId: cs.id }, update: seoFields, create: { ...seoFields, caseStudyId: cs.id } });
      } else {
        await tx.seo.deleteMany({ where: { caseStudyId: cs.id } });
      }

      // Changing the slug of a case study that has been live: 301 the old URL to the new one.
      if (existing && existing.slug !== slug && existing.publishedAt) {
        const from = caseStudyPath(existing.slug).toLowerCase();
        const to = caseStudyPath(slug);
        await tx.redirect.updateMany({ where: { toPath: from }, data: { toPath: to } });
        await tx.redirect.deleteMany({ where: { fromPath: to.toLowerCase() } });
        await tx.redirect.upsert({ where: { fromPath: from }, update: { toPath: to, statusCode: 301 }, create: { fromPath: from, toPath: to } });
      }

      const action = !existing ? "case_study.create"
        : status === "PUBLISHED" && existing.status !== "PUBLISHED" ? "case_study.publish"
        : status !== "PUBLISHED" && existing.status === "PUBLISHED" ? "case_study.unpublish"
        : "case_study.update";
      await tx.auditLog.create({ data: { actorId: user.id, action, entityType: "CaseStudy", entityId: cs.id } });
      return { id: cs.id, slug: cs.slug, oldSlug: existing?.slug };
    });

    revalidateCaseStudy(result.slug, result.oldSlug);
    return { ok: true, data: { id: result.id, slug: result.slug } };
  } catch (err) {
    return fail(err);
  }
}

/** Moves a case study to the Trash: it becomes a draft (off the site) and remembers its status for Restore. */
export async function trashCaseStudy(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(CASE_STUDY_ROLES);
    const cs = await db.caseStudy.findUnique({ where: { id } });
    if (!cs) return { ok: false, error: "This case study no longer exists." };
    if (cs.trashedAt) return { ok: true, data: undefined };
    await db.$transaction([
      db.caseStudy.update({ where: { id }, data: { trashedAt: new Date(), statusBeforeTrash: cs.status, status: "DRAFT" } }),
      db.auditLog.create({ data: { actorId: user.id, action: "case_study.trash", entityType: "CaseStudy", entityId: id } }),
    ]);
    revalidateCaseStudy(cs.slug);
    return { ok: true, data: undefined };
  } catch (err) {
    return fail(err);
  }
}

export async function restoreCaseStudy(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(CASE_STUDY_ROLES);
    const cs = await db.caseStudy.findUnique({ where: { id } });
    if (!cs) return { ok: false, error: "This case study no longer exists." };
    if (!cs.trashedAt) return { ok: true, data: undefined };
    const status: ContentStatus = cs.statusBeforeTrash === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
    await db.$transaction([
      db.caseStudy.update({
        where: { id },
        data: { trashedAt: null, statusBeforeTrash: null, status, ...(status === "PUBLISHED" && !cs.publishedAt ? { publishedAt: new Date() } : {}) },
      }),
      db.auditLog.create({ data: { actorId: user.id, action: "case_study.restore", entityType: "CaseStudy", entityId: id } }),
    ]);
    revalidateCaseStudy(cs.slug);
    return { ok: true, data: undefined };
  } catch (err) {
    return fail(err);
  }
}

/** Permanently deletes a case study that is already in the Trash (its SEO row goes with it). Uploaded images stay in the media library. */
export async function deleteCaseStudy(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(CASE_STUDY_ROLES);
    const cs = await db.caseStudy.findUnique({ where: { id } });
    if (!cs) return { ok: true, data: undefined };
    if (!cs.trashedAt) return { ok: false, error: "Move the case study to the Trash first, then delete it from there." };
    await db.$transaction([
      db.caseStudy.delete({ where: { id } }),
      db.auditLog.create({ data: { actorId: user.id, action: "case_study.delete", entityType: "CaseStudy", entityId: id, changes: { title: cs.title, slug: cs.slug } } }),
    ]);
    revalidateCaseStudy(cs.slug);
    return { ok: true, data: undefined };
  } catch (err) {
    return fail(err);
  }
}
