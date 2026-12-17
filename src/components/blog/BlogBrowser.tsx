"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { postPath } from "@/lib/blog";
import { CategoryChip, PostTile, ReadMore, Thumb, type TilePost } from "./BlogTile";

export type BrowserPost = TilePost;
type Category = { name: string; slug: string };

const ALL = "";

/**
 * Category pills, the featured (newest) post and the card grid. Filtering happens in the browser;
 * the chosen category is kept in ?category= so a filtered view can be shared or reloaded.
 */
export default function BlogBrowser({ posts, categories }: { posts: BrowserPost[]; categories: Category[] }) {
  const [active, setActive] = useState(ALL);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("category") ?? ALL;
    if (categories.some((c) => c.slug === slug)) setActive(slug);
  }, [categories]);

  const choose = (slug: string) => {
    setActive(slug);
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("category", slug);
    else url.searchParams.delete("category");
    window.history.replaceState(null, "", url);
  };

  const shown = useMemo(
    () => (active ? posts.filter((p) => p.categories.some((c) => c.slug === active)) : posts),
    [posts, active],
  );
  const [featured, ...rest] = shown;

  return (
    <>
      <div className="bi-filter">
        <div className="bi-pills" role="group" aria-label="Filter articles by category">
          <button type="button" className="bi-pill" aria-pressed={active === ALL} onClick={() => choose(ALL)}>
            All Articles
          </button>
          {categories.map((c) => (
            <button key={c.slug} type="button" className="bi-pill" aria-pressed={active === c.slug} onClick={() => choose(c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
        <p className="bi-count" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? "article" : "articles"}
        </p>
      </div>

      {!featured ? (
        <p className="bi-empty">
          {posts.length ? "There are no articles in this category yet." : "No articles have been published yet. Please check back soon."}
        </p>
      ) : (
        <>
          <article className="bi-featured">
            <Link href={postPath(featured.slug)} className="bi-featured-media" tabIndex={-1} aria-hidden="true">
              <Thumb post={featured} priority sizes="(max-width: 900px) 92vw, 640px" />
            </Link>
            <div className="bi-featured-body">
              <span className="bi-badge"><Star size={11} fill="currentColor" aria-hidden="true" /> Featured</span>
              <CategoryChip post={featured} />
              <h2 className="bi-featured-title"><Link href={postPath(featured.slug)}>{featured.title}</Link></h2>
              <p className="bi-featured-text">{featured.summary}</p>
              <ReadMore post={featured} />
            </div>
          </article>

          {rest.length > 0 && (
            <div className="bi-grid">
              {rest.map((p) => <PostTile key={p.id} post={p} />)}
            </div>
          )}
        </>
      )}
    </>
  );
}
