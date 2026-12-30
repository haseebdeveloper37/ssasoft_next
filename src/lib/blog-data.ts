import "server-only";
import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { publishDuePosts } from "@/lib/scheduler";
import { POSTS_PER_PAGE } from "@/lib/blog";

/** A post is public when it is PUBLISHED and its publish date has passed. */
const publicWhere = (extra: Prisma.PostWhereInput = {}): Prisma.PostWhereInput => ({
  status: "PUBLISHED",
  publishedAt: { lte: new Date() },
  ...extra,
});

const cardSelect = {
  id: true,
  title: true,
  slug: true,
  excerpt: true,
  contentHtml: true,
  publishedAt: true,
  featuredImage: { select: { url: true, alt: true, width: true, height: true } },
  author: { select: { name: true, slug: true } },
  categories: { select: { name: true, slug: true }, orderBy: { name: "asc" } },
} satisfies Prisma.PostSelect;

export type PostCard = Omit<Prisma.PostGetPayload<{ select: typeof cardSelect }>, "contentHtml"> & {
  summary: string;
  readingMinutes: number;
};

/** Plain-text summary: the excerpt, or the start of the content. */
export function summarize(excerpt: string | null, html: string, max = 160) {
  const text = (excerpt?.trim() || htmlToText(html)).replace(/\s+/g, " ");
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text;
}

export function htmlToText(html: string) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export const readingMinutes = (html: string) => Math.max(1, Math.round(htmlToText(html).split(" ").length / 200));

function toCard({ contentHtml, ...post }: Prisma.PostGetPayload<{ select: typeof cardSelect }>): PostCard {
  return { ...post, summary: summarize(post.excerpt, contentHtml), readingMinutes: readingMinutes(contentHtml) };
}

export type PostFilter = { categoryId?: string; tagId?: string; authorId?: string; reviewerId?: string };

/** One page of public posts, newest first. */
export async function getPostPage(page: number, filter: PostFilter = {}) {
  await publishDuePosts(); // scheduled posts go live on the next page render after their time
  const where = publicWhere({
    ...(filter.categoryId ? { categories: { some: { id: filter.categoryId } } } : {}),
    ...(filter.tagId ? { tags: { some: { id: filter.tagId } } } : {}),
    ...(filter.authorId ? { authorId: filter.authorId } : {}),
    // Someone who both wrote and reviewed a post is only shown as its author, as on the post page.
    ...(filter.reviewerId ? { reviewerId: filter.reviewerId, authorId: { not: filter.reviewerId } } : {}),
  });
  const [total, posts] = await Promise.all([
    db.post.count({ where }),
    db.post.findMany({
      where,
      select: cardSelect,
      orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
      skip: (page - 1) * POSTS_PER_PAGE,
      take: POSTS_PER_PAGE,
    }),
  ]);
  return { posts: posts.map(toCard), total, totalPages: Math.max(1, Math.ceil(total / POSTS_PER_PAGE)) };
}

/** Every public post, newest first (the blog home shows them all and filters by category in the browser). */
export async function getAllPublicPosts() {
  await publishDuePosts();
  const posts = await db.post.findMany({
    where: publicWhere(),
    select: cardSelect,
    orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
  });
  return posts.map(toCard);
}

/** Categories that have at least one public post, for the filter bar. */
export const getActiveCategories = cache(async () => {
  const categories = await db.category.findMany({
    where: { posts: { some: publicWhere() } },
    select: { id: true, name: true, slug: true, _count: { select: { posts: { where: publicWhere() } } } },
    orderBy: { name: "asc" },
  });
  return categories.map((c) => ({ id: c.id, name: c.name, slug: c.slug, count: c._count.posts }));
});

/** A single public post by slug (cached per request, shared by generateMetadata and the page). */
export const getPublicPost = cache(async (slug: string) => {
  await publishDuePosts();
  return db.post.findFirst({
    where: publicWhere({ slug }),
    include: {
      featuredImage: { select: { url: true, alt: true, width: true, height: true } },
      author: { select: { id: true, name: true, slug: true, bio: true, jobTitle: true, avatar: { select: { url: true, alt: true } } } },
      reviewer: { select: { id: true, name: true, slug: true, jobTitle: true, avatar: { select: { url: true, alt: true } } } },
      categories: { select: { id: true, name: true, slug: true }, orderBy: { name: "asc" } },
      tags: { select: { name: true, slug: true }, orderBy: { name: "asc" } },
      seo: { include: { ogImage: { select: { url: true, width: true, height: true, alt: true } } } },
    },
  });
});

/** Up to `take` other public posts sharing a category, newest first, topped up with recent posts. */
export async function getRelatedPosts(postId: string, categoryIds: string[], take = 3) {
  const related = categoryIds.length
    ? await db.post.findMany({
        where: publicWhere({ id: { not: postId }, categories: { some: { id: { in: categoryIds } } } }),
        select: cardSelect,
        orderBy: { publishedAt: "desc" },
        take,
      })
    : [];
  if (related.length < take) {
    const more = await db.post.findMany({
      where: publicWhere({ id: { notIn: [postId, ...related.map((p) => p.id)] } }),
      select: cardSelect,
      orderBy: { publishedAt: "desc" },
      take: take - related.length,
    });
    related.push(...more);
  }
  return related.map(toCard);
}

export const getCategoryBySlug = cache((slug: string) =>
  db.category.findUnique({ where: { slug }, select: { id: true, name: true, slug: true, description: true } }),
);
export const getTagBySlug = cache((slug: string) => db.tag.findUnique({ where: { slug }, select: { id: true, name: true, slug: true } }));
export const getAuthorBySlug = cache((slug: string) =>
  db.author.findUnique({
    where: { slug },
    select: {
      id: true, name: true, slug: true, jobTitle: true, bio: true, about: true, highlights: true, expertise: true,
      qualifications: true, education: true, linkedinUrl: true, avatar: { select: { url: true } },
    },
  }),
);

/** For the sitemap: indexable public posts and categories that have posts. */
export async function getSitemapEntries() {
  const [posts, categories] = await Promise.all([
    db.post.findMany({
      where: publicWhere({ OR: [{ seo: null }, { seo: { noindex: false } }] }),
      select: { slug: true, updatedAt: true },
      orderBy: { publishedAt: "desc" },
    }),
    getActiveCategories(),
  ]);
  return { posts, categories };
}

/** Parses a "page" route segment. Returns null for anything that isn't a page number ≥ 2. */
export function parsePageParam(raw: string) {
  if (!/^[1-9]\d{0,4}$/.test(raw)) return null;
  const n = Number(raw);
  return n >= 2 ? n : null;
}
