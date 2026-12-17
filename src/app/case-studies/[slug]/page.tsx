import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, HandHeart, Handshake, PersonStanding, Shield } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { inter } from "@/lib/fonts";
import { breadcrumbJsonLd, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { paragraphs, type CsImage } from "@/lib/case-studies/content";
import { CASE_STUDIES_PATH, caseStudyPath, getPublicCaseStudy } from "@/lib/case-studies/data";

// Cached and regenerated at most every 5 minutes; saving in the dashboard refreshes it immediately.
export const revalidate = 300;
export const generateStaticParams = async () => [];

type Params = { params: Promise<{ slug: string }> };

const absolute = (url: string) => (url.startsWith("/") ? `${SITE_URL}${url}` : url);
const num = (i: number) => String(i + 1).padStart(2, "0");

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const cs = await getPublicCaseStudy((await params).slug);
  if (!cs) return {};
  const path = caseStudyPath(cs.slug);
  const title = cs.seo?.title || cs.title;
  const description = cs.seo?.description || cs.summary || cs.sections.hero.intro.slice(0, 160);
  const image = cs.seo?.ogImage ?? cs.featuredImage;
  const images = image
    ? [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined, alt: image.alt ?? cs.title }]
    : [DEFAULT_OG_IMAGE];
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    alternates: { canonical: cs.seo?.canonicalUrl || path },
    openGraph: { type: "article", siteName: SITE_NAME, locale: "en_US", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [images[0].url] },
    ...(cs.seo?.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Uploaded/local images go through next/image (resized, WebP/AVIF); others are shown as-is. */
function CsPicture({ img, sizes, priority, className }: { img: CsImage; sizes: string; priority?: boolean; className?: string }) {
  if (img.url.startsWith("/") && img.width && img.height) {
    return <Image src={img.url} alt={img.alt} width={img.width} height={img.height} sizes={sizes} priority={priority} className={className} />;
  }
  // eslint-disable-next-line @next/next/no-img-element -- size unknown or remote
  return <img src={img.url} alt={img.alt} className={className} loading={priority ? "eager" : "lazy"} decoding="async" />;
}

function Head({ eyebrow, heading, intro, id, light }: { eyebrow?: string; heading: string; intro?: string; id: string; light?: boolean }) {
  return (
    <div className={`cs-head${light ? " cs-head--light" : ""}`}>
      {eyebrow && <p className="cs-eyebrow">{eyebrow}</p>}
      <h2 id={id}>{heading}</h2>
      {intro && paragraphs(intro).map((p, i) => <p key={i} className="cs-intro">{p}</p>)}
    </div>
  );
}

export default async function CaseStudyPage({ params }: Params) {
  const cs = await getPublicCaseStudy((await params).slug);
  if (!cs) notFound();

  const s = cs.sections;
  const path = caseStudyPath(cs.slug);
  const headline = s.hero.headline || cs.title;
  const { hero, glimpse, overview, challenges, solution, features, tech, results, comparison, cta } = s;
  const diagram = overview.diagram;
  const solutionRows = challenges.items.filter((c) => c.solutionTitle || c.solutionText);

  const crumbs = [{ name: "Home", path: "/" }, { name: "Case Studies", path: CASE_STUDIES_PATH }, { name: cs.title, path }];
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": cs.seo?.schemaType || "Article",
    "@id": `${SITE_URL}${path}#article`,
    mainEntityOfPage: `${SITE_URL}${path}`,
    headline: headline.slice(0, 110),
    description: cs.seo?.description || cs.summary || hero.intro.slice(0, 160),
    image: cs.featuredImage ? [absolute(cs.featuredImage.url)] : [`${SITE_URL}${DEFAULT_OG_IMAGE.url}`],
    datePublished: cs.publishedAt?.toISOString(),
    dateModified: cs.updatedAt.toISOString(),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(cs.industry ? { about: cs.industry.name } : {}),
  };

  return (
    <main className={`cs-page ${inter.variable}`}>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      {cs.seo?.schemaJson ? <JsonLd data={cs.seo.schemaJson as object} /> : null}

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="cs-hero" aria-labelledby="cs-title">
        <div className="cs-wrap cs-hero-grid">
          <div className="cs-hero-copy">
            {hero.eyebrow && <p className="cs-hero-eyebrow">{hero.eyebrow}</p>}
            <h1 id="cs-title">{headline}</h1>
            {hero.intro && <p className="cs-hero-text">{hero.intro}</p>}
            {hero.ctaLabel && hero.ctaUrl && (
              <Link className="cs-btn cs-btn--primary" href={hero.ctaUrl}>{hero.ctaLabel} <ArrowUpRight size={16} aria-hidden="true" /></Link>
            )}
            {hero.tags.length > 0 && (
              <ul className="cs-tags" aria-label="Project tags">{hero.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            )}
          </div>

          {(hero.image || hero.card.title) && (
            <div className="cs-hero-visual">
              {hero.image && <CsPicture img={hero.image} sizes="(max-width: 900px) 92vw, 520px" priority className="cs-hero-img" />}
              {hero.card.title && (
                <div className="cs-hero-card">
                  {hero.card.eyebrow && <p className="cs-hero-card-eyebrow">{hero.card.eyebrow}</p>}
                  <p className="cs-hero-card-title">{hero.card.title}</p>
                  {hero.card.items.length > 0 && (
                    <ol>{hero.card.items.map((it, i) => <li key={i}><span>{num(i)}</span>{it}</li>)}</ol>
                  )}
                  {hero.card.footnotes.map((f, i) => <p key={i} className="cs-hero-card-note">{f}</p>)}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Project glimpse ──────────────────────────────────── */}
      {glimpse.show && glimpse.facts.some((f) => f.value) && (
        <section className="cs-section cs-glimpse" aria-labelledby="cs-glimpse">
          <div className="cs-wrap">
            <Head id="cs-glimpse" eyebrow={glimpse.eyebrow} heading={glimpse.heading || "Project Glimpse"} intro={glimpse.intro} />
            <dl className="cs-facts">
              {glimpse.facts.filter((f) => f.value).map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* ── Overview + business model diagram ────────────────── */}
      {overview.show && (overview.heading || overview.body) && (
        <section className="cs-section cs-section--tint cs-overview" aria-labelledby="cs-overview">
          <div className={`cs-wrap${diagram.hub.title ? " cs-split" : ""}`}>
            <div>
              <Head id="cs-overview" eyebrow={overview.eyebrow} heading={overview.heading} intro={overview.intro} />
              <div className="cs-prose">{paragraphs(overview.body).map((p, i) => <p key={i}>{p}</p>)}</div>
            </div>
            {diagram.hub.title && (
              <figure className="cs-diagram">
                {diagram.eyebrow && <figcaption className="cs-eyebrow">{diagram.eyebrow}</figcaption>}
                {diagram.sources.length > 0 && (
                  <div className="cs-diagram-row" style={{ gridTemplateColumns: `repeat(${diagram.sources.length}, 1fr)` }}>
                    {diagram.sources.map((n, i) => (
                      <div key={i} className="cs-node">
                        <span className="cs-node-ic" aria-hidden="true">{i === 0 ? <HandHeart size={20} /> : <Handshake size={20} />}</span>
                        <div><b>{n.title}</b><span>{n.text}</span></div>
                      </div>
                    ))}
                  </div>
                )}
                {diagram.sourceLabels.some(Boolean) && (
                  <div className="cs-diagram-row cs-diagram-labels" style={{ gridTemplateColumns: `repeat(${Math.max(diagram.sources.length, 1)}, 1fr)` }}>
                    {diagram.sourceLabels.map((l, i) => <span key={i}>{l}</span>)}
                  </div>
                )}
                <div className="cs-node cs-node--hub">
                  <span className="cs-node-ic" aria-hidden="true"><Shield size={20} /></span>
                  <div><b>{diagram.hub.title}</b><span>{diagram.hub.text}</span></div>
                </div>
                {diagram.hubLabel && <div className="cs-diagram-labels cs-diagram-labels--single"><span>{diagram.hubLabel}</span></div>}
                {diagram.outcome.title && (
                  <div className="cs-node cs-node--outcome">
                    <span className="cs-node-ic" aria-hidden="true"><PersonStanding size={20} /></span>
                    <div><b>{diagram.outcome.title}</b><span>{diagram.outcome.text}</span></div>
                  </div>
                )}
              </figure>
            )}
          </div>
        </section>
      )}

      {/* ── Business challenges ──────────────────────────────── */}
      {challenges.show && challenges.items.length > 0 && (
        <section className="cs-section cs-challenges" aria-labelledby="cs-challenges">
          <div className="cs-wrap">
            <Head id="cs-challenges" eyebrow={challenges.eyebrow} heading={challenges.heading} intro={challenges.intro} />
            <ol className="cs-cards cs-cards--tinted">
              {challenges.items.map((c, i) => (
                <li key={i} className="cs-card">
                  <span className="cs-num">{num(i)}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── Our solution (challenge → solution) ──────────────── */}
      {solution.show && (solution.heading || solutionRows.length > 0) && (
        <section className="cs-section cs-section--dark cs-solution" aria-labelledby="cs-solution">
          <div className="cs-wrap">
            {(() => {
              // The "learn more" link closes the last intro paragraph instead of standing on its own line.
              const link = solution.linkLabel && solution.linkUrl
                ? <Link href={solution.linkUrl} className="cs-inline-link">{solution.linkLabel}</Link>
                : null;
              const intro = paragraphs(solution.intro ?? "");
              return (
                <div className="cs-head cs-head--light">
                  {solution.eyebrow && <p className="cs-eyebrow">{solution.eyebrow}</p>}
                  <h2 id="cs-solution">{solution.heading}</h2>
                  {intro.map((p, i) => (
                    <p key={i} className="cs-intro">{p}{link && i === intro.length - 1 && <> {link}</>}</p>
                  ))}
                  {link && intro.length === 0 && <p className="cs-intro">{link}</p>}
                </div>
              );
            })()}
            {solutionRows.length > 0 && (
              <div className="cs-map" role="table" aria-label={`${solution.challengeColumn || "Business challenge"} and ${solution.solutionColumn || "solution"}`}>
                <div className="cs-map-row cs-map-head" role="row">
                  <span role="columnheader">{solution.challengeColumn || "Business challenge"}</span>
                  <span role="columnheader">{solution.solutionColumn || "SSA Soft solution"}</span>
                </div>
                {solutionRows.map((c, i) => (
                  <div key={i} className="cs-map-row" role="row">
                    <div role="cell" className="cs-map-challenge"><span className="cs-num">{num(i)}</span>{c.shortLabel || c.title}</div>
                    <div role="cell"><h3>{c.solutionTitle}</h3><p>{c.solutionText}</p></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Platform capabilities ────────────────────────────── */}
      {features.show && features.items.length > 0 && (
        <section className="cs-section cs-features" aria-labelledby="cs-features">
          <div className="cs-wrap">
            <Head id="cs-features" eyebrow={features.eyebrow} heading={features.heading} intro={features.intro} />
            <ol className="cs-cards cs-cards--outlined">
              {features.items.map((f, i) => (
                <li key={i} className="cs-card">
                  <span className="cs-num cs-num--box">{num(i)}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── Technology stack ─────────────────────────────────── */}
      {tech.show && tech.items.length > 0 && (
        <section className="cs-section cs-section--tint cs-techs" aria-labelledby="cs-tech">
          <div className="cs-wrap">
            <Head id="cs-tech" eyebrow={tech.eyebrow} heading={tech.heading} intro={tech.intro} />
            <ul className="cs-tech">
              {tech.items.map((t, i) => (
                <li key={i}>
                  {t.logo
                    // eslint-disable-next-line @next/next/no-img-element -- small logos, mostly SVG
                    ? <img src={t.logo} alt="" width={48} height={48} loading="lazy" />
                    : <span className="cs-tech-fallback" aria-hidden="true">{t.name.slice(0, 2)}</span>}
                  <span>{t.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Results & impact ─────────────────────────────────── */}
      {results.show && (results.items.length > 0 || results.images.length > 0) && (
        <section className="cs-section cs-impact" aria-labelledby="cs-results">
          <div className="cs-wrap">
            <Head id="cs-results" eyebrow={results.eyebrow} heading={results.heading} intro={results.intro} />
            {results.items.length > 0 && (
              <ul className="cs-results">
                {results.items.map((r, i) => (
                  <li key={i}>
                    <h3><Check size={18} strokeWidth={2.5} aria-hidden="true" />{r.title}</h3>
                    <p>{r.text}</p>
                  </li>
                ))}
              </ul>
            )}
            {results.images.length > 0 && (
              <div className="cs-shots">
                {results.images.map((img, i) => (
                  <figure key={i}><CsPicture img={img} sizes="(max-width: 900px) 92vw, 620px" /></figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── Before / after ───────────────────────────────────── */}
      {comparison.show && comparison.rows.length > 0 && (
        <section className="cs-section cs-section--tint cs-before-after" aria-labelledby="cs-compare">
          <div className="cs-wrap">
            <Head id="cs-compare" eyebrow={comparison.eyebrow} heading={comparison.heading} intro={comparison.intro} />
            <div className="cs-compare-scroll">
              <table className="cs-compare">
                <thead><tr><th scope="col">{comparison.beforeLabel || "Before"}</th><th scope="col">{comparison.afterLabel || "After"}</th></tr></thead>
                <tbody>{comparison.rows.map((r, i) => <tr key={i}><td>{r.before}</td><td>{r.after}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ── Call to action ───────────────────────────────────── */}
      {cta.show && cta.heading && (
        <section className="cs-cta cs-cta--single" aria-labelledby="cs-cta">
          <div className="cs-wrap cs-cta-grid">
            <div>
              {cta.eyebrow && <p className="cs-eyebrow cs-eyebrow--light">{cta.eyebrow}</p>}
              <h2 id="cs-cta">{cta.heading}</h2>
              {cta.text && <p className="cs-cta-text">{cta.text}</p>}
            </div>
            <div className="cs-cta-actions">
              <Link className="cs-btn cs-btn--primary" href="/contact-us/">Discuss Your Project <ArrowUpRight size={18} aria-hidden="true" /></Link>
              <Link className="cs-btn cs-btn--ghost" href="/services/">Explore Our Services <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
