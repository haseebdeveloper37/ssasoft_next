import Link from "next/link";
import { BLOG_PATH, categoryPath } from "@/lib/blog";
import { getActiveCategories, type PostCard as PostCardData } from "@/lib/blog-data";
import BlogBreadcrumb, { type Crumb } from "./BlogBreadcrumb";
import PostCard from "./PostCard";
import Pagination from "./Pagination";

type Props = {
  crumbs: Crumb[];
  heading: string;
  intro?: string | null;
  posts: PostCardData[];
  page: number;
  totalPages: number;
  pageHref: (n: number) => string;
  activeCategorySlug?: string;
  emptyText?: string;
};

/** Shared layout for the blog home and the category, tag and author archives. */
export default async function BlogArchive({ crumbs, heading, intro, posts, page, totalPages, pageHref, activeCategorySlug, emptyText }: Props) {
  const categories = await getActiveCategories();
  return (
    <main className="about-page blog-page">
      <BlogBreadcrumb crumbs={crumbs} />
      <div className="blog-container">
        <header className="blog-archive-head">
          <h1>{heading}{page > 1 && <span className="blog-page-no"> — Page {page}</span>}</h1>
          {intro && <p>{intro}</p>}
        </header>

        {categories.length > 0 && (
          <nav className="blog-cats" aria-label="Blog categories">
            <Link href={BLOG_PATH} aria-current={!activeCategorySlug ? "page" : undefined}>All</Link>
            {categories.map((c) => (
              <Link key={c.id} href={categoryPath(c.slug)} aria-current={activeCategorySlug === c.slug ? "page" : undefined}>
                {c.name} <span>{c.count}</span>
              </Link>
            ))}
          </nav>
        )}

        {posts.length ? (
          <div className="blog-grid">
            {posts.map((p, i) => <PostCard key={p.id} post={p} priority={i < 3} />)}
          </div>
        ) : (
          <p className="blog-empty">{emptyText ?? "No articles have been published yet. Please check back soon."}</p>
        )}

        <Pagination page={page} totalPages={totalPages} href={pageHref} />
      </div>
    </main>
  );
}
