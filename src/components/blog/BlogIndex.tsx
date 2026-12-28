import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { webPageJsonLd } from "@/lib/seo";
import { BLOG_DESCRIPTION, BLOG_TITLE } from "./archives";
import { BLOG_PATH } from "@/lib/blog";
import { getActiveCategories, getAllPublicPosts } from "@/lib/blog-data";
import BlogBrowser, { type BrowserPost } from "./BlogBrowser";
import NewsletterSignup from "./NewsletterSignup";
import { toTile } from "./BlogTile";

/** The blog home (/blog/): hero, category filter, featured post, card grid and newsletter band. */
export default async function BlogIndex() {
  const [posts, categories] = await Promise.all([getAllPublicPosts(), getActiveCategories()]);

  const items: BrowserPost[] = posts.map(toTile);

  return (
    <main className="bi-page">
      <JsonLd
        data={webPageJsonLd({
          type: "CollectionPage",
          title: BLOG_TITLE,
          description: BLOG_DESCRIPTION,
          path: BLOG_PATH,
          crumbs: [{ name: "Home", path: "/" }, { name: "Blog", path: BLOG_PATH }],
        })}
      />

      <section className="bi-hero">
        <div className="bi-hero-art" aria-hidden="true">
          <Image src="/images/blog-hero.webp" alt="" fill priority sizes="(max-width: 900px) 100vw, 55vw" />
        </div>
        <div className="bi-wrap bi-hero-inner">
          <p className="bi-eyebrow">SSA Soft Blog</p>
          <h1 className="bi-hero-title">
            Insights on Software, AI &amp; <span>Digital Transformation</span>
          </h1>
          <p className="bi-hero-text">
            Practical guides for US business leaders on custom software, AI, cloud and mobile apps, written by the team
            that designs, builds and supports them every day.
          </p>
        </div>
      </section>

      <div className="bi-wrap">
        <BlogBrowser posts={items} categories={categories.map((c) => ({ name: c.name, slug: c.slug }))} />
      </div>

      <section className="bi-news">
        <div className="bi-wrap bi-news-inner">
          <div>
            <p className="bi-eyebrow">Stay updated</p>
            <h2 className="bi-news-title">Get new insights in your inbox</h2>
            <p className="bi-news-text">
              One practical email when we publish a new guide on software, AI or digital transformation. No spam.
            </p>
          </div>
          <div>
            <NewsletterSignup />
            <p className="bi-news-cta">
              Have a project in mind?{" "}
              <Link href="/contact-us/">
                Book a free consultation <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
