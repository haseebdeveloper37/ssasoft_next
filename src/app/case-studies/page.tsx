import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { inter } from "@/lib/fonts";
import CaseStudiesHero from "@/components/case-studies/CaseStudiesHero";
import CaseStudyGrid from "@/components/case-studies/CaseStudyGrid";
import { caseStudyPath, getCaseStudyCards } from "@/lib/case-studies/data";

// Cached and regenerated at most every 5 minutes; saving in the dashboard refreshes it immediately.
export const revalidate = 300;

const SEO = {
  title: "Case Studies",
  description:
    "Real projects, real business solutions: see how SSA Soft builds custom software, AI, mobile apps and web platforms for healthcare, nonprofit, retail and e-commerce organizations.",
  path: "/case-studies/",
};

export const metadata: Metadata = pageMetadata(SEO);

export default async function CaseStudiesPage() {
  const cards = await getCaseStudyCards();
  const items = cards.map((c) => ({
    id: c.id,
    title: c.title,
    href: caseStudyPath(c.slug),
    summary: c.summary ?? "",
    industry: c.industry,
    image: c.featuredImage,
  }));

  return (
    <main className={`cs-page ${inter.variable}`}>
      <JsonLd data={webPageJsonLd({ ...SEO, type: "CollectionPage", crumbs: [{ name: "Home", path: "/" }, { name: "Case Studies", path: SEO.path }] })} />
      <CaseStudiesHero />

      <section className="cs-section" aria-label="Case studies">
        <div className="cs-wrap">
          <CaseStudyGrid items={items} />
        </div>
      </section>

      <section className="cs-cta" aria-labelledby="csa-cta">
        <div className="cs-wrap cs-cta-grid">
          <div>
            <h2 id="csa-cta">Have a Similar Challenge in Your Business?</h2>
            <p className="cs-cta-text">Tell us about your project, and our team will help you plan the right software solution for your requirements.</p>
          </div>
          <div className="cs-cta-actions">
            <a className="cs-btn cs-btn--primary" href="#cs-consultation">Discuss Your Project <ArrowRight size={16} aria-hidden="true" /></a>
            <Link className="cs-btn cs-btn--ghost" href="/services/">Explore Our Services <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
