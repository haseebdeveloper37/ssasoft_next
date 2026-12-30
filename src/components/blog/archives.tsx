import "server-only";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { BLOG_PATH, blogPath, categoryPath, tagPath } from "@/lib/blog";
import { getCategoryBySlug, getPostPage, getTagBySlug, parsePageParam, summarize } from "@/lib/blog-data";
import BlogArchive from "./BlogArchive";

// Route files under src/app/blog/ are thin wrappers around these functions.

export const BLOG_TITLE = "Blog";
export const BLOG_DESCRIPTION =
  "Insights from SSA Soft on AI, custom software, web and mobile development, ecommerce and digital marketing.";

/** "2" -> 2; anything else (including "1", which has its own URL) -> 404. */
export function pageFromParam(raw: string) {
  const page = parsePageParam(raw);
  if (!page) notFound();
  return page;
}

export const titled = (title: string, page: number) => (page > 1 ? `${title} — Page ${page}` : title);

// ── Blog home ──
export function blogMetadata(page: number): Metadata {
  return pageMetadata({ title: titled(BLOG_TITLE, page), description: BLOG_DESCRIPTION, path: blogPath(page) });
}

// ── Category ──
export async function categoryMetadata(slug: string, page: number): Promise<Metadata> {
  const category = await getCategoryBySlug(slug);
  if (!category) return {};
  return pageMetadata({
    title: titled(`${category.name} Articles`, page),
    description: category.description ? summarize(category.description, "") : `Articles about ${category.name} from the SSA Soft blog.`,
    path: categoryPath(category.slug, page),
  });
}
export async function CategoryArchive({ slug, page }: { slug: string; page: number }) {
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();
  const { posts, totalPages } = await getPostPage(page, { categoryId: category.id });
  if (page > totalPages) notFound();
  return (
    <BlogArchive crumbs={[{ name: "Blog", path: BLOG_PATH }, { name: category.name, path: categoryPath(category.slug) }]}
      heading={category.name} intro={page === 1 ? category.description : null} activeCategorySlug={category.slug}
      posts={posts} page={page} totalPages={totalPages} pageHref={(n) => categoryPath(category.slug, n)}
      emptyText="There are no articles in this category yet." />
  );
}

// ── Tag ──
export async function tagMetadata(slug: string, page: number): Promise<Metadata> {
  const tag = await getTagBySlug(slug);
  if (!tag) return {};
  return pageMetadata({
    title: titled(`Articles tagged “${tag.name}”`, page),
    description: `Articles tagged ${tag.name} on the SSA Soft blog.`,
    path: tagPath(tag.slug, page),
  });
}
export async function TagArchive({ slug, page }: { slug: string; page: number }) {
  const tag = await getTagBySlug(slug);
  if (!tag) notFound();
  const { posts, totalPages } = await getPostPage(page, { tagId: tag.id });
  if (page > totalPages) notFound();
  return (
    <BlogArchive crumbs={[{ name: "Blog", path: BLOG_PATH }, { name: `#${tag.name}`, path: tagPath(tag.slug) }]}
      heading={`Tagged: ${tag.name}`} posts={posts} page={page} totalPages={totalPages} pageHref={(n) => tagPath(tag.slug, n)}
      emptyText="There are no articles with this tag yet." />
  );
}
