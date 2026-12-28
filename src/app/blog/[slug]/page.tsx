import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { ArrowRight } from "lucide-react";
import BlogImage from "@/components/blog/BlogImage";
import PostToc from "@/components/blog/PostToc";
import { PostTile, toTile } from "@/components/blog/BlogTile";
import { breadcrumbJsonLd } from "@/lib/seo";
import { faqFromContent, withHeadingIds } from "@/lib/blog-content";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { authorPath, BLOG_PATH, postPath, tagPath } from "@/lib/blog";
import { getActiveCategories, getPublicPost, getRelatedPosts, summarize } from "@/lib/blog-data";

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

type Person = { name: string; slug: string; jobTitle: string | null; avatar: { url: string } | null };

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

/** "Written by" / "Reviewed by" card in the hero. */
function Byline({ label, person }: { label: string; person: Person }) {
  return (
    <div className="pp-byline">
      <span className="pp-avatar" aria-hidden="true">
        {person.avatar ? <BlogImage src={person.avatar.url} alt="" sizes="48px" /> : initials(person.name)}
      </span>
      <span className="pp-byline-text">
        <span className="pp-byline-label">{label}</span>
        <Link href={authorPath(person.slug)} className="pp-byline-name">{person.name}</Link>
        <span className="pp-byline-role">{person.jobTitle ? `${person.jobTitle}, SSA Soft` : "SSA Soft"}</span>
      </span>
    </div>
  );
}

/** Highlights the post's main category inside its title, as in the design ("… for <Digital Transformation>"). */
function Title({ title, highlight }: { title: string; highlight?: string }) {
  const at = highlight ? title.toLowerCase().indexOf(highlight.toLowerCase()) : -1;
  if (!highlight || at < 0) return <>{title}</>;
  return <>{title.slice(0, at)}<span>{title.slice(at, at + highlight.length)}</span>{title.slice(at + highlight.length)}</>;
}

export default async function BlogPostPage({ params }: Params) {
  const post = await getPublicPost((await params).slug);
  if (!post) notFound();

  const path = postPath(post.slug);
  const primary = post.categories[0];
  const [related, categories] = await Promise.all([
    getRelatedPosts(post.id, post.categories.map((c) => c.id)),
    getActiveCategories(),
  ]);
  const { html, toc } = withHeadingIds(post.contentHtml);
  const faq = faqFromContent(post.content);
  const own = new Set(post.categories.map((c) => c.slug));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": post.seo?.schemaType || "BlogPosting",
    "@id": `${SITE_URL}${path}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
    headline: post.title.slice(0, 110),
    description: summarize(post.excerpt, post.contentHtml, 160),
    image: post.featuredImage ? [absolute(post.featuredImage.url)] : [`${SITE_URL}${DEFAULT_OG_IMAGE.url}`],
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: { "@type": "Person", name: post.author.name, url: `${SITE_URL}${authorPath(post.author.slug)}`, ...(post.author.jobTitle ? { jobTitle: post.author.jobTitle } : {}) },
    publisher: { "@id": `${SITE_URL}/#organization` },
    articleSection: primary?.name,
    keywords: post.tags.map((t) => t.name).join(", ") || undefined,
  };
  const faqJsonLd = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      }
    : null;

  return (
    <main className="pp-page">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: BLOG_PATH }, { name: post.title, path }])} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}
      {post.seo?.schemaJson ? <JsonLd data={post.seo.schemaJson as object} /> : null}

      <header className="pp-hero">
        <div className="pp-wrap">
          {primary && <p className="pp-eyebrow"><Link href={`${BLOG_PATH}?category=${primary.slug}`}>{primary.name}</Link></p>}
          <h1 className="pp-title"><Title title={post.title} highlight={primary?.name} /></h1>
          <div className="pp-bylines">
            <Byline label="Written by" person={post.author} />
            {post.reviewer && post.reviewer.id !== post.author.id && <Byline label="Reviewed by" person={post.reviewer} />}
          </div>
        </div>
      </header>

      <div className="pp-wrap pp-layout">
        <article className="pp-main">
          {/* html comes from contentHtml, rendered on the server from sanitised editor JSON (src/lib/editor/render.ts). */}
          <div className="pp-prose" dangerouslySetInnerHTML={{ __html: html }} />
          {post.tags.length > 0 && (
            <footer className="pp-tags">
              <span>Tags:</span>
              {post.tags.map((t) => <Link key={t.slug} href={tagPath(t.slug)}>#{t.name}</Link>)}
            </footer>
          )}
        </article>

        <aside className="pp-side" aria-label="Article sidebar">
          <div className="pp-card pp-consult">
            <p className="pp-consult-title">Book a Free Consultation</p>
            <p>Planning a new platform or modernizing an old one? Our team will help you map the right first step.</p>
            <Link href="/contact-us/" className="pp-consult-btn">Get Started <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <PostToc items={toc} />
          {categories.length > 0 && (
            <nav className="pp-card pp-cats" aria-labelledby="pp-cats-title">
              <p id="pp-cats-title" className="pp-card-title">Categories</p>
              <ul>
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link href={`${BLOG_PATH}?category=${c.slug}`} className={own.has(c.slug) ? "is-current" : undefined}>{c.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section className="pp-related" aria-labelledby="related-heading">
          <div className="pp-wrap">
            <div className="pp-related-head">
              <h2 id="related-heading">Related Articles</h2>
              <Link href={BLOG_PATH}>View all articles <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
            <div className="bi-grid">
              {related.map((p) => <PostTile key={p.id} post={toTile(p)} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
