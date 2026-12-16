import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PostCard as PostCardData } from "@/lib/blog-data";
import { categoryPath, postPath } from "@/lib/blog";
import BlogImage from "./BlogImage";

export const formatDate = (d: Date) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function PostCard({ post, priority }: { post: PostCardData; priority?: boolean }) {
  const href = postPath(post.slug);
  const category = post.categories[0];
  return (
    <article className="blog-card">
      <Link href={href} className="blog-card-media" tabIndex={-1} aria-hidden="true">
        {post.featuredImage ? (
          <BlogImage src={post.featuredImage.url} alt={post.featuredImage.alt} priority={priority}
            sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 360px" />
        ) : (
          <span className="blog-card-placeholder">SSA Soft</span>
        )}
      </Link>
      <div className="blog-card-body">
        {category && <Link className="blog-chip" href={categoryPath(category.slug)}>{category.name}</Link>}
        <h2 className="blog-card-title"><Link href={href}>{post.title}</Link></h2>
        <p className="blog-card-meta">
          {post.publishedAt && <time dateTime={post.publishedAt.toISOString()}>{formatDate(post.publishedAt)}</time>}
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
        </p>
        <p className="blog-card-summary">{post.summary}</p>
        <Link href={href} className="blog-card-more" aria-label={`Read more: ${post.title}`}>
          Read more <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
