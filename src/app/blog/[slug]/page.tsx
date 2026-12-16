import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import BlogBreadcrumb from "@/components/blog/BlogBreadcrumb";
import BlogImage from "@/components/blog/BlogImage";
import PostCard, { formatDate } from "@/components/blog/PostCard";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { authorPath, BLOG_PATH, categoryPath, postPath, tagPath } from "@/lib/blog";
import { getPublicPost, getRelatedPosts, readingMinutes, summarize } from "@/lib/blog-data";

// Cached and regenerated at most every 5 minutes; saving the post in the admin refreshes it immediately.
export const revalidate = 300;
export const generateStaticParams = async () => [];

type Params = { params: Promise<{ slug: string }> };

const absolute = (url: string) => (url.startsWith("/") ? `${SITE_URL}${url}` : url);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPublicPost((await params).slug);
  if (!post) return {};
  const seo = post.seo;
  const path = postPath(post.slug);
  const title = seo?.title || post.title;
  const description = seo?.description || summarize(post.excerpt, post.contentHtml, 160);
  const image = seo?.ogImage ?? post.featuredImage;
  const images = image
    ? [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined, alt: image.alt ?? post.title }]
    : [DEFAULT_OG_IMAGE];
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    alternates: { canonical: seo?.canonicalUrl || path },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      images,
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: [`${SITE_URL}${authorPath(post.author.slug)}`],
      section: post.categories[0]?.name,
      tags: post.tags.map((t) => t.name),
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.twitterTitle || title,
      description: seo?.twitterDescription || description,
      images: [images[0].url],
    },
    ...(seo?.noindex || seo?.nofollow ? { robots: { index: !seo.noindex, follow: !seo.nofollow } } : {}),
  };
}

export default async function BlogPostPage({ params }: Params) {
  const post = await getPublicPost((await params).slug);
  if (!post) notFound();

  const path = postPath(post.slug);
  const primary = post.categories[0];
  const related = await getRelatedPosts(post.id, post.categories.map((c) => c.id));
  const minutes = readingMinutes(post.contentHtml);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": post.seo?.schemaType || "BlogPosting",
    "@id": `${SITE_URL}${path}#article`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    headline: post.title.slice(0, 110),
    description: summarize(post.excerpt, post.contentHtml, 160),
    image: post.featuredImage ? [absolute(post.featuredImage.url)] : [`${SITE_URL}${DEFAULT_OG_IMAGE.url}`],
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: { "@type": "Person", name: post.author.name, url: `${SITE_URL}${authorPath(post.author.slug)}` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    articleSection: primary?.name,
    keywords: post.tags.map((t) => t.name).join(", ") || undefined,
  };

  return (
    <main className="about-page blog-page">
      <JsonLd data={articleJsonLd} />
      {post.seo?.schemaJson ? <JsonLd data={post.seo.schemaJson as object} /> : null}
      <BlogBreadcrumb
        crumbs={[
          { name: "Blog", path: BLOG_PATH },
          ...(primary ? [{ name: primary.name, path: categoryPath(primary.slug) }] : []),
          { name: post.title, path },
        ]}
      />

      <article className="blog-article">
        <header className="blog-article-head">
          {post.categories.length > 0 && (
            <div className="blog-article-cats">
              {post.categories.map((c) => <Link key={c.id} className="blog-chip" href={categoryPath(c.slug)}>{c.name}</Link>)}
            </div>
          )}
          <h1>{post.title}</h1>
          <p className="blog-article-meta">
            By <Link href={authorPath(post.author.slug)}>{post.author.name}</Link>
            {post.publishedAt && (
              <>
                <span aria-hidden="true">·</span>
                <time dateTime={post.publishedAt.toISOString()}>{formatDate(post.publishedAt)}</time>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{minutes} min read</span>
          </p>
        </header>

        {post.featuredImage && (
          <figure className="blog-article-hero">
            <BlogImage src={post.featuredImage.url} alt={post.featuredImage.alt ?? post.title} priority sizes="(max-width: 960px) 92vw, 900px" />
          </figure>
        )}

        {/* contentHtml is rendered on the server from sanitised editor JSON (src/lib/editor/render.ts). */}
        <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

        {post.tags.length > 0 && (
          <footer className="blog-article-tags">
            <span>Tags:</span>
            {post.tags.map((t) => <Link key={t.slug} href={tagPath(t.slug)}>#{t.name}</Link>)}
          </footer>
        )}

        <aside className="blog-author-box" aria-label="About the author">
          <div className="blog-author-avatar" aria-hidden="true">
            {post.author.avatar ? (
              <BlogImage src={post.author.avatar.url} alt="" sizes="72px" />
            ) : (
              post.author.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()
            )}
          </div>
          <div>
            <p className="blog-author-label">Written by</p>
            <p className="blog-author-name"><Link href={authorPath(post.author.slug)}>{post.author.name}</Link></p>
            {post.author.bio && <p className="blog-author-bio">{post.author.bio}</p>}
          </div>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="blog-related" aria-labelledby="related-heading">
          <div className="blog-container">
            <h2 id="related-heading">Related Articles</h2>
            <div className="blog-grid">
              {related.map((p) => <PostCard key={p.id} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
