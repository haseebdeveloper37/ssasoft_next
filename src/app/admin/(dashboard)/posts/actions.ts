"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ContentStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { BLOG_MANAGER_ROLES, BLOG_ROLES, ForbiddenError, isBlogManager, requireUser, type SessionUser } from "@/lib/authz";
import { renderEditorContent } from "@/lib/editor/render";
import { slugify } from "@/lib/slug";
import { postPath, RESERVED_POST_SLUGS } from "@/lib/blog";
import { authorForUser } from "@/lib/authors";

export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

const optionalText = (max: number) =>
  z.string().trim().max(max).optional().transform((v) => (v ? v : null));

const postSchema = z.object({
  id: z.string().cuid().optional(),
  title: z.string().trim().min(1, "Title is required.").max(255),
  slug: z.string().trim().max(200).optional(),
  content: z.unknown(),
  excerpt: optionalText(1000),
  status: z.enum(["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"]),
  scheduledAt: z.string().datetime({ offset: true }).optional().nullable(),
  featuredImageId: z.string().cuid().nullable().optional(),
  featuredImageAlt: optionalText(500),
  categoryIds: z.array(z.string().cuid()).max(50).default([]),
  tags: z.array(z.string().trim().min(1).max(100)).max(50).default([]),
  authorId: z.string().cuid().optional().nullable(),
  /** Dashboard user shown as "Reviewed by"; null = none. */
  reviewerUserId: z.string().cuid().optional().nullable(),
  seo: z
    .object({
      title: optionalText(255),
      description: optionalText(500),
      focusKeyword: optionalText(255),
      canonicalUrl: z.union([z.literal(""), z.string().trim().url({ protocol: /^https?$/, error: "Enter a full http(s) URL." }).max(2048)]).optional().transform((v) => v || null),
      noindex: z.boolean().default(false),
    })
    .prefault({ noindex: false }),
});

export type PostInput = z.input<typeof postSchema>;

function fail(err: unknown): { ok: false; error: string } {
  if (err instanceof ForbiddenError) return { ok: false, error: err.message };
  console.error("[admin/posts]", err);
  return { ok: false, error: "Something went wrong while saving. Please try again." };
}

async function uniqueSlug(tx: Prisma.TransactionClient, model: "post" | "author" | "category" | "tag", base: string, exceptId?: string) {
  const taken = async (slug: string) => {
    const where = { slug, NOT: exceptId ? { id: exceptId } : undefined };
    switch (model) {
      case "post": return !!(await tx.post.findFirst({ where, select: { id: true } }));
      case "author": return !!(await tx.author.findFirst({ where, select: { id: true } }));
      case "category": return !!(await tx.category.findFirst({ where, select: { id: true } }));
      case "tag": return !!(await tx.tag.findFirst({ where, select: { id: true } }));
    }
  };
  let slug = base.slice(0, 190);
  if (model === "post" && RESERVED_POST_SLUGS.has(slug)) slug = `${slug}-post`; // would clash with /blog/page/, /blog/category/ ...
  for (let i = 2; await taken(slug); i++) slug = `${base.slice(0, 190)}-${i}`;
  return slug;
}

export async function savePost(input: PostInput): Promise<ActionResult<{ id: string; slug: string }>> {
  try {
    const user = await requireUser(BLOG_ROLES);
    const parsed = postSchema.safeParse(input);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) fieldErrors[issue.path.join(".")] ??= issue.message;
      return { ok: false, error: "Please fix the highlighted fields.", fieldErrors };
    }
    const data = parsed.data;
    const manager = isBlogManager(user.role);

    let content;
    try {
      content = renderEditorContent(data.content);
    } catch (err) {
      console.error("[admin] editor content rejected:", err);
      return { ok: false, error: `The post content could not be read (${err instanceof Error ? err.message : "unknown reason"}).`, fieldErrors: { content: "Invalid content." } };
    }
    if (data.status !== "DRAFT" && !content.text && !content.html.includes("<img")) {
      return { ok: false, error: "Add some content before publishing.", fieldErrors: { content: "Content is required to publish." } };
    }

    let scheduledAt: Date | null = null;
    if (data.status === "SCHEDULED") {
      scheduledAt = data.scheduledAt ? new Date(data.scheduledAt) : null;
      if (!scheduledAt || scheduledAt <= new Date()) {
        return { ok: false, error: "Pick a future date and time to schedule.", fieldErrors: { scheduledAt: "Must be in the future." } };
      }
    }

    const result = await db.$transaction(async (tx) => {
      const existing = data.id
        ? await tx.post.findUnique({ where: { id: data.id }, include: { author: { select: { userId: true } } } })
        : null;
      if (data.id && !existing) throw new ForbiddenError("This post no longer exists.");
      // Authors may only edit their own posts.
      if (existing && !manager && existing.author.userId !== user.id) throw new ForbiddenError();
      if (existing?.trashedAt) throw new ForbiddenError("This post is in the Trash. Restore it before editing.");

      // Byline: managers may pick any author; authors always publish under their own profile.
      let authorId: string;
      if (manager && data.authorId) {
        const chosen = await tx.author.findUnique({ where: { id: data.authorId }, select: { id: true } });
        if (!chosen) throw new ForbiddenError("The selected author no longer exists.");
        authorId = chosen.id;
      } else if (existing && manager) authorId = existing.authorId;
      else authorId = (await authorForUser(tx, user)).id;

      // Reviewed by: any active dashboard user; stored as their public profile.
      let reviewerId: string | null = null;
      if (data.reviewerUserId) {
        const reviewer = await tx.user.findFirst({ where: { id: data.reviewerUserId, active: true }, select: { id: true, name: true, email: true } });
        if (!reviewer) throw new ForbiddenError("The selected reviewer is no longer an active user.");
        reviewerId = (await authorForUser(tx, reviewer)).id;
      }

      const slug = await uniqueSlug(tx, "post", slugify(data.slug || data.title) || "post", existing?.id);

      // Only existing categories can be attached (authors can't create categories).
      const categories = data.categoryIds.length
        ? await tx.category.findMany({ where: { id: { in: data.categoryIds } }, select: { id: true } })
        : [];

      // Tags are created on the fly by name.
      const tagIds: string[] = [];
      for (const name of [...new Set(data.tags.map((t) => t.replace(/\s+/g, " ")))]) {
        const tagSlug = slugify(name);
        if (!tagSlug) continue;
        const tag = await tx.tag.upsert({ where: { slug: tagSlug }, update: {}, create: { name, slug: tagSlug }, select: { id: true } });
        tagIds.push(tag.id);
      }

      if (data.featuredImageId) {
        const media = await tx.media.findUnique({ where: { id: data.featuredImageId }, select: { id: true } });
        if (!media) throw new ForbiddenError("The featured image no longer exists. Please upload it again.");
        if (data.featuredImageAlt !== undefined) {
          await tx.media.update({ where: { id: media.id }, data: { alt: data.featuredImageAlt } });
        }
      }

      const status = data.status as ContentStatus;
      const publishedAt =
        status === "PUBLISHED" ? existing?.publishedAt ?? new Date() : existing?.publishedAt ?? null; // first publish date never changes

      const fields = {
        title: data.title,
        slug,
        excerpt: data.excerpt,
        content: content.json as Prisma.InputJsonValue,
        contentHtml: content.html,
        status,
        publishedAt,
        scheduledAt,
        featuredImageId: data.featuredImageId ?? null,
        authorId,
        reviewerId,
        categories: { set: categories.map((c) => ({ id: c.id })) },
        tags: { set: tagIds.map((id) => ({ id })) },
      };

      const post = existing
        ? await tx.post.update({ where: { id: existing.id }, data: fields })
        : await tx.post.create({
            data: { ...fields, categories: { connect: fields.categories.set }, tags: { connect: fields.tags.set } },
          });

      // SEO: keep a row only when something was filled in.
      const seo = data.seo;
      const hasSeo = seo.title || seo.description || seo.focusKeyword || seo.canonicalUrl || seo.noindex;
      if (hasSeo) {
        const seoFields = {
          title: seo.title,
          description: seo.description,
          focusKeyword: seo.focusKeyword,
          canonicalUrl: seo.canonicalUrl,
          noindex: seo.noindex,
        };
        await tx.seo.upsert({ where: { postId: post.id }, update: seoFields, create: { ...seoFields, postId: post.id } });
      } else {
        await tx.seo.deleteMany({ where: { postId: post.id } });
      }

      // Changing the slug of a post that has been live: 301 the old URL to the new one.
      if (existing && existing.slug !== slug && existing.publishedAt) {
        const from = postPath(existing.slug).toLowerCase();
        const to = postPath(slug);
        await tx.redirect.updateMany({ where: { toPath: from }, data: { toPath: to } }); // avoid chains
        await tx.redirect.deleteMany({ where: { fromPath: to.toLowerCase() } }); // new URL must not redirect away
        await tx.redirect.upsert({ where: { fromPath: from }, update: { toPath: to, statusCode: 301 }, create: { fromPath: from, toPath: to } });
      }

      await tx.postRevision.create({
        data: {
          postId: post.id,
          title: post.title,
          content: content.json as Prisma.InputJsonValue,
          contentHtml: content.html,
          excerpt: post.excerpt,
          savedById: user.id,
        },
      });

      const action =
        !existing ? "post.create"
        : status === "PUBLISHED" && existing.status !== "PUBLISHED" ? "post.publish"
        : status !== "PUBLISHED" && existing.status === "PUBLISHED" ? "post.unpublish"
        : "post.update";
      await tx.auditLog.create({
        data: {
          actorId: user.id,
          action,
          entityType: "Post",
          entityId: post.id,
          changes: existing && existing.status !== status ? { status: { from: existing.status, to: status } } : undefined,
        },
      });

      return { id: post.id, slug: post.slug, oldSlug: existing?.slug };
    });

    revalidatePath("/admin/posts/");
    revalidatePath(postPath(result.slug));
    if (result.oldSlug && result.oldSlug !== result.slug) revalidatePath(postPath(result.oldSlug));
    revalidatePath("/blog/", "layout");
  revalidatePath("/author/", "layout");
    revalidatePath("/sitemap.xml");
    return { ok: true, data: { id: result.id, slug: result.slug } };
  } catch (err) {
    return fail(err);
  }
}

function revalidatePost(slug: string) {
  revalidatePath("/admin/posts/");
  revalidatePath(postPath(slug));
  revalidatePath("/blog/", "layout");
  revalidatePath("/author/", "layout");
  revalidatePath("/sitemap.xml");
}

/** Loads a post the current user may trash, restore or delete (managers: any post; authors: their own). */
async function ownPost(user: SessionUser, id: string) {
  const post = await db.post.findUnique({ where: { id }, include: { author: { select: { userId: true } } } });
  if (post && !isBlogManager(user.role) && post.author.userId !== user.id) throw new ForbiddenError();
  return post;
}

/**
 * Moves a post to the Trash. It becomes a draft (so it leaves the public site, sitemap and feeds)
 * and remembers its status so Restore can put it back.
 */
export async function trashPost(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(BLOG_ROLES);
    const post = await ownPost(user, id);
    if (!post) return { ok: false, error: "This post no longer exists." };
    if (post.trashedAt) return { ok: true, data: undefined };
    await db.$transaction([
      db.post.update({ where: { id }, data: { trashedAt: new Date(), statusBeforeTrash: post.status, status: "DRAFT" } }),
      db.auditLog.create({
        data: { actorId: user.id, action: "post.trash", entityType: "Post", entityId: id, changes: { status: { from: post.status, to: "DRAFT" } } },
      }),
    ]);
    revalidatePost(post.slug);
    return { ok: true, data: undefined };
  } catch (err) {
    return fail(err);
  }
}

/** Takes a post out of the Trash with the status it had before (a schedule whose time has passed comes back as a draft). */
export async function restorePost(id: string): Promise<ActionResult<{ status: ContentStatus }>> {
  try {
    const user = await requireUser(BLOG_ROLES);
    const post = await ownPost(user, id);
    if (!post) return { ok: false, error: "This post no longer exists." };
    if (!post.trashedAt) return { ok: true, data: { status: post.status } };
    let status: ContentStatus = post.statusBeforeTrash ?? "DRAFT";
    if (status === "SCHEDULED" && (!post.scheduledAt || post.scheduledAt <= new Date())) status = "DRAFT";
    await db.$transaction([
      db.post.update({
        where: { id },
        data: {
          trashedAt: null,
          statusBeforeTrash: null,
          status,
          ...(status === "PUBLISHED" && !post.publishedAt ? { publishedAt: new Date() } : {}),
        },
      }),
      db.auditLog.create({
        data: { actorId: user.id, action: "post.restore", entityType: "Post", entityId: id, changes: { status: { from: post.status, to: status } } },
      }),
    ]);
    revalidatePost(post.slug);
    return { ok: true, data: { status } };
  } catch (err) {
    return fail(err);
  }
}

/** Permanently deletes a post that is already in the Trash. */
export async function deletePost(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(BLOG_ROLES);
    const post = await ownPost(user, id);
    if (!post) return { ok: true, data: undefined };
    if (!post.trashedAt) return { ok: false, error: "Move the post to the Trash first, then delete it from there." };
    if (!isBlogManager(user.role) && post.publishedAt) {
      // Authors may permanently delete only their own posts that were never published.
      throw new ForbiddenError("A post that has been published can only be permanently deleted by an editor or admin.");
    }
    await db.$transaction([
      db.post.delete({ where: { id } }), // cascades to seo + revisions
      db.auditLog.create({
        data: { actorId: user.id, action: "post.delete", entityType: "Post", entityId: id, changes: { title: post.title, slug: post.slug } },
      }),
    ]);
    revalidatePost(post.slug);
    return { ok: true, data: undefined };
  } catch (err) {
    return fail(err);
  }
}

const quickCategorySchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(200),
  parentId: z.string().cuid().nullable().optional(),
});

/** "Add new category" from inside the post form (editors and above). */
export async function quickCreateCategory(input: z.input<typeof quickCategorySchema>): Promise<ActionResult<{ id: string; name: string; parentId: string | null }>> {
  try {
    const user = await requireUser(BLOG_MANAGER_ROLES);
    const data = quickCategorySchema.parse(input);
    const category = await db.$transaction(async (tx) => {
      const slug = await uniqueSlug(tx, "category", slugify(data.name) || "category");
      const created = await tx.category.create({ data: { name: data.name, slug, parentId: data.parentId ?? null } });
      await tx.auditLog.create({ data: { actorId: user.id, action: "category.create", entityType: "Category", entityId: created.id } });
      return created;
    });
    revalidatePath("/admin/categories/");
    return { ok: true, data: { id: category.id, name: category.name, parentId: category.parentId } };
  } catch (err) {
    if (err instanceof z.ZodError) return { ok: false, error: err.issues[0]?.message ?? "Invalid category." };
    return fail(err);
  }
}
