import "server-only";
import type { JSONContent } from "@tiptap/react";
import { db } from "@/lib/db";
import { isBlogManager, type SessionUser } from "@/lib/authz";
import type { PostFormValues } from "./PostForm";

/** Everything the post form needs besides the post itself. */
export async function loadFormOptions(user: SessionUser) {
  const manager = isBlogManager(user.role);
  const [categories, authors, reviewers] = await Promise.all([
    db.category.findMany({ select: { id: true, name: true, parentId: true }, orderBy: { name: "asc" } }),
    manager ? db.author.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }) : null,
    db.user.findMany({ where: { active: true }, select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);
  return { categories, authors, reviewers, canManageCategories: manager };
}

export const emptyPost: PostFormValues = {
  title: "",
  slug: "",
  content: null,
  excerpt: "",
  status: "DRAFT",
  scheduledAt: null,
  publishedAt: null,
  featuredImage: null,
  categoryIds: [],
  tags: [],
  authorId: null,
  reviewerUserId: null,
  seo: { title: "", description: "", focusKeyword: "", canonicalUrl: "", noindex: false },
};

export async function loadPost(id: string) {
  const post = await db.post.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, userId: true } },
      reviewer: { select: { userId: true } },
      featuredImage: { select: { id: true, url: true, alt: true } },
      categories: { select: { id: true } },
      tags: { select: { name: true } },
      seo: true,
    },
  });
  if (!post) return null;
  const values: PostFormValues = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    content: post.content as JSONContent,
    excerpt: post.excerpt ?? "",
    status: post.status,
    scheduledAt: post.scheduledAt?.toISOString() ?? null,
    publishedAt: post.publishedAt?.toISOString() ?? null,
    featuredImage: post.featuredImage ? { id: post.featuredImage.id, url: post.featuredImage.url, alt: post.featuredImage.alt ?? "" } : null,
    categoryIds: post.categories.map((c) => c.id),
    tags: post.tags.map((t) => t.name),
    authorId: post.author.id,
    reviewerUserId: post.reviewer?.userId ?? null,
    seo: {
      title: post.seo?.title ?? "",
      description: post.seo?.description ?? "",
      focusKeyword: post.seo?.focusKeyword ?? "",
      canonicalUrl: post.seo?.canonicalUrl ?? "",
      noindex: post.seo?.noindex ?? false,
    },
  };
  return { values, authorUserId: post.author.userId, everPublished: Boolean(post.publishedAt), trashed: Boolean(post.trashedAt) };
}
