"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ContentStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { BLOG_MANAGER_ROLES, BLOG_ROLES, ForbiddenError, isBlogManager, requireUser, type SessionUser } from "@/lib/authz";
import { renderEditorContent } from "@/lib/editor/render";
import { slugify } from "@/lib/slug";
import { postPath, RESERVED_POST_SLUGS } from "@/lib/blog";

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

/** The Author profile (byline) for a dashboard user; created on first use. */
async function authorForUser(tx: Prisma.TransactionClient, user: SessionUser) {
  const existing = await tx.author.findUnique({ where: { userId: user.id } });
  if (existing) return existing;
  const name = user.name || user.email || "Author";
  return tx.author.create({ data: { userId: user.id, name, slug: await uniqueSlug(tx, "author", slugify(name) || "author") } });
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

      // Byline: managers may pick any author; authors always publish under their own profile.
      let authorId: string;
      if (manager && data.authorId) {
        const chosen = await tx.author.findUnique({ where: { id: data.authorId }, select: { id: true } });
        if (!chosen) throw new ForbiddenError("The selected author no longer exists.");
        authorId = chosen.id;
      } else if (existing && manager) authorId = existing.authorId;
      else authorId = (await authorForUser(tx, user)).id;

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
    revalidatePath("/sitemap.xml");
    return { ok: true, data: { id: result.id, slug: result.slug } };
  } catch (err) {
    return fail(err);
  }
}

export async function deletePost(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser(BLOG_ROLES);
    const post = await db.post.findUnique({ where: { id }, include: { author: { select: { userId: true } } } });
    if (!post) return { ok: true, data: undefined };
    if (!isBlogManager(user.role)) {
      // Authors may delete only their own posts that were never published.
      if (post.author.userId !== user.id || post.publishedAt) {
        throw new ForbiddenError("Published posts can't be deleted by authors. Change the status to Archived instead.");
      }
    }
    await db.$transaction([
      db.post.delete({ where: { id } }), // cascades to seo + revisions
      db.auditLog.create({
        data: { actorId: user.id, action: "post.delete", entityType: "Post", entityId: id, changes: { title: post.title, slug: post.slug } },
      }),
    ]);
    revalidatePath("/admin/posts/");
    revalidatePath(postPath(post.slug));
    revalidatePath("/blog/", "layout");
    revalidatePath("/sitemap.xml");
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
