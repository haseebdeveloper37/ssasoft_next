import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { postPath } from "@/lib/blog";
import BlogImage from "./BlogImage";

// Pieces of the blog card, shared by the blog home (BlogBrowser) and the related posts on a post page.

export type TilePost = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  image: { url: string; alt: string | null } | null;
  categories: { name: string; slug: string }[];
};

export function CategoryChip({ post }: { post: TilePost }) {
  const c = post.categories[0];
  return c ? <span className="bi-chip">{c.name}</span> : null;
}

export function ReadMore({ post }: { post: TilePost }) {
  return (
    <Link href={postPath(post.slug)} className="bi-more" aria-label={`Read article: ${post.title}`}>
      Read Article <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

/** The post's featured image, or a branded title card when it has none. */
export function Thumb({ post, sizes, priority }: { post: TilePost; sizes: string; priority?: boolean }) {
  if (post.image) return <BlogImage src={post.image.url} alt={post.image.alt} sizes={sizes} priority={priority} />;
  return (
    <span className="bi-thumb">
      <span className="bi-thumb-eyebrow">SSA Soft Blog</span>
      <span className="bi-thumb-title">{post.title}</span>
      {post.categories[0] && <span className="bi-thumb-tag">{post.categories[0].name}</span>}
    </span>
  );
}

/** A grid card: image or title card, category, title, summary and "Read Article". */
export function PostTile({ post, headingLevel = 3 }: { post: TilePost; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="bi-card">
      <Link href={postPath(post.slug)} className="bi-card-media" tabIndex={-1} aria-hidden="true">
        <Thumb post={post} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 380px" />
      </Link>
      <div className="bi-card-body">
        <CategoryChip post={post} />
        <H className="bi-card-title"><Link href={postPath(post.slug)}>{post.title}</Link></H>
        <p className="bi-card-text">{post.summary}</p>
        <ReadMore post={post} />
      </div>
    </article>
  );
}

/** Card data from a post loaded with the blog's card query. */
export function toTile(p: { id: string; title: string; slug: string; summary: string; featuredImage: { url: string; alt: string | null } | null; categories: { name: string; slug: string }[] }): TilePost {
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    summary: p.summary,
    image: p.featuredImage ? { url: p.featuredImage.url, alt: p.featuredImage.alt } : null,
    categories: p.categories.map((c) => ({ name: c.name, slug: c.slug })),
  };
}
