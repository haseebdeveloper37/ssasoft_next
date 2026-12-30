import "server-only";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { ORGANIZATION_ID, pageMetadata, SITE_NAME, SITE_URL, webPageId } from "@/lib/seo";
import { authorPath, BLOG_PATH, postPath } from "@/lib/blog";
import { getAuthorBySlug, getPostPage, summarize, type PostCard } from "@/lib/blog-data";
import BlogImage from "./BlogImage";
import { Thumb, toTile } from "./BlogTile";
import Pagination from "./Pagination";
import { titled } from "./archives";

// Public author page (/author/<slug>/). Everything about the person comes from the dashboard's
// "Public profile" form; whatever is empty there is left out here.

/** One item per line; blank lines and typed bullets are dropped. */
const lines = (text: string | null) =>
  (text ?? "").split(/\r?\n/).map((l) => l.replace(/^\s*[-•]\s+/, "").trim()).filter(Boolean);
const paragraphs = (text: string | null) => (text ?? "").split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);
const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
const shortDate = (d: Date) => d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

/** Turns **words** into bold text. */
function Bold({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>;
}

function description(author: { name: string; jobTitle: string | null; bio: string | null }) {
  if (author.bio) return summarize(author.bio, "");
  return `${author.name}${author.jobTitle ? `, ${author.jobTitle} at SSA Soft` : ""}: profile and articles on the SSA Soft blog.`;
}

export async function authorMetadata(slug: string, page: number): Promise<Metadata> {
  const author = await getAuthorBySlug(slug);
  if (!author) return {};
  return pageMetadata({
    title: titled(author.jobTitle ? `${author.name}, ${author.jobTitle}` : author.name, page),
    description: description(author),
    path: authorPath(author.slug, page),
  });
}

function Articles({ id, heading, intro, posts }: { id: string; heading: string; intro: string; posts: PostCard[] }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{heading}</h2>
      <p className="ap-sub">{intro}</p>
      <div className="ap-grid">
        {posts.map((p) => (
          <Link key={p.id} className="ap-post" href={postPath(p.slug)}>
            <span className="ap-post-media"><Thumb post={toTile(p)} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 390px" /></span>
            <span className="ap-post-body">
              <span className="ap-meta">
                {p.categories[0] && <b>{p.categories[0].name}</b>}
                {p.publishedAt && <time dateTime={p.publishedAt.toISOString()}>{shortDate(p.publishedAt)}</time>}
              </span>
              <h3>{p.title}</h3>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function AuthorProfile({ slug, page }: { slug: string; page: number }) {
  const author = await getAuthorBySlug(slug);
  if (!author) notFound();
  // Both lists share the page number: page 2 shows the next articles of each.
  const written = await getPostPage(page, { authorId: author.id });
  const reviewed = await getPostPage(page, { reviewerId: author.id });
  const totalPages = Math.max(written.totalPages, reviewed.totalPages);
  if (page > totalPages) notFound();

  const { name } = author;
  const path = authorPath(author.slug);
  const url = `${SITE_URL}${path}`;
  const role = author.jobTitle ? `${author.jobTitle}, ${SITE_NAME}` : SITE_NAME;
  const label = reviewed.total ? (written.total ? "Author & Reviewer" : "Reviewer") : "Author";
  const highlights = lines(author.highlights);
  const about = paragraphs(author.about);
  const expertise = lines(author.expertise);
  const qualifications = lines(author.qualifications);
  const hasQualifications = qualifications.length > 0 || Boolean(author.education);
  const hasSide = expertise.length > 0 || hasQualifications;
  const avatar = author.avatar?.url;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", "@id": webPageId(path), url, name: `${name} | ${SITE_NAME}`, mainEntity: { "@id": `${url}#person` } },
      {
        "@type": "Person",
        "@id": `${url}#person`,
        name,
        url,
        description: author.bio ?? undefined,
        jobTitle: author.jobTitle ?? undefined,
        image: avatar ? (avatar.startsWith("/") ? `${SITE_URL}${avatar}` : avatar) : undefined,
        worksFor: { "@id": ORGANIZATION_ID },
        sameAs: author.linkedinUrl ? [author.linkedinUrl] : undefined,
        knowsAbout: expertise.length ? expertise : undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"], ["Blog", BLOG_PATH], [name, path]].map(([n, p], i) => ({
          "@type": "ListItem", position: i + 1, name: n, item: `${SITE_URL}${p}`,
        })),
      },
    ],
  };

  return (
    <main className="ap-page">
      <JsonLd data={jsonLd} />

      <header className="ap-hero">
        <div className="ap-wrap">
          <div className="ap-card">
            <span className="ap-photo">
              {avatar ? <BlogImage src={avatar} alt={`${name}, ${role}`} sizes="168px" priority /> : <span aria-hidden="true">{initials(name)}</span>}
            </span>
            <div>
              <span className="ap-eyebrow">{label}</span>
              <h1>{name}</h1>
              <p className="ap-role">{role}</p>
              {author.bio && <p className="ap-bio">{author.bio}</p>}
              {highlights.length > 0 && <ul className="ap-facts">{highlights.map((h, i) => <li key={i}>{h}</li>)}</ul>}
            </div>
            {author.linkedinUrl && (
              <a className="ap-linkedin" href={author.linkedinUrl} target="_blank" rel="noopener" aria-label={`${name} on LinkedIn`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>
              </a>
            )}
          </div>
        </div>
      </header>

      {page === 1 && (about.length > 0 || hasSide) && (
        <section className={`ap-wrap ap-about${about.length && hasSide ? "" : " is-single"}`}>
          {about.length > 0 && (
            <div>
              <h2>About {name}</h2>
              {about.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          )}
          {hasSide && (
            <aside className="ap-side" aria-label={`${name}'s expertise and qualifications`}>
              {expertise.length > 0 && (
                <div className="ap-box">
                  <h3>Expertise</h3>
                  <ul>{expertise.map((e, i) => <li key={i}>{e}</li>)}</ul>
                </div>
              )}
              {hasQualifications && (
                <div className="ap-box">
                  <h3>Experience and qualifications</h3>
                  {qualifications.map((q, i) => <p key={i}><Bold text={q} /></p>)}
                  {author.education && <small>Education: {author.education}</small>}
                </div>
              )}
            </aside>
          )}
        </section>
      )}

      <div className="ap-posts">
        <div className="ap-wrap">
          {written.posts.length > 0 && (
            <Articles id="written-heading" heading={`Articles by ${name}`} intro={`Articles written by ${name} for the SSA Soft blog.`} posts={written.posts} />
          )}
          {reviewed.posts.length > 0 && (
            <Articles id="reviewed-heading" heading={`Articles reviewed by ${name}`}
              intro={`Every article below was reviewed by ${name} for accuracy before publishing.`} posts={reviewed.posts} />
          )}
          {!written.total && !reviewed.total && <p className="ap-empty">{name} hasn&rsquo;t published any articles yet.</p>}
          <Pagination page={page} totalPages={totalPages} href={(n) => authorPath(author.slug, n)} />
        </div>
      </div>

      <section className="ap-cta">
        <div className="ap-wrap">
          <div className="ap-cta-in">
            <div>
              <h2>Planning a software project?</h2>
              <p>Talk to SSA Soft&rsquo;s project team about your goals, timeline and the right first step.</p>
            </div>
            <Link className="ap-btn" href="/contact-us/">Book a Free Consultation</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
