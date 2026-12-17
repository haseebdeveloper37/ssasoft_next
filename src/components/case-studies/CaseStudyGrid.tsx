"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type GridItem = {
  id: string;
  title: string;
  href: string;
  summary: string;
  industry: { name: string; slug: string } | null;
  image: { url: string; alt: string | null; width: number | null; height: number | null } | null;
};

/** Archive list with "All Projects" + one filter tab per industry (only shown when there is more than one). */
export default function CaseStudyGrid({ items }: { items: GridItem[] }) {
  const [filter, setFilter] = useState("*");
  const industries = [...new Map(items.filter((i) => i.industry).map((i) => [i.industry!.slug, i.industry!])).values()];
  const shown = filter === "*" ? items : items.filter((i) => i.industry?.slug === filter);

  return (
    <>
      <div className="csa-filters" role="group" aria-label="Filter case studies">
        <button type="button" className={filter === "*" ? "is-active" : ""} aria-pressed={filter === "*"} onClick={() => setFilter("*")}>All Projects</button>
        {industries.length > 1 && industries.map((ind) => (
          <button key={ind.slug} type="button" className={filter === ind.slug ? "is-active" : ""} aria-pressed={filter === ind.slug} onClick={() => setFilter(ind.slug)}>
            {ind.name}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="csa-empty">No case studies in this category yet.</p>
      ) : (
        <ul className="csa-list">
          {shown.map((cs, i) => (
            <li key={cs.id} className="csa-card">
              <Link href={cs.href} className="csa-card-media" tabIndex={-1} aria-hidden="true">
                {cs.image && (cs.image.url.startsWith("/") ? (
                  <Image src={cs.image.url} alt="" fill sizes="(max-width: 900px) 92vw, 760px" priority={i === 0} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element -- remote image
                  <img src={cs.image.url} alt="" loading="lazy" />
                ))}
              </Link>
              <div className="csa-card-body">
                {cs.industry && <p className="csa-card-tag">{cs.industry.name}</p>}
                <h2><Link href={cs.href}>{cs.title}</Link></h2>
                {cs.summary && <p className="csa-card-text">{cs.summary}</p>}
                <Link href={cs.href} className="csa-card-link" aria-label={`Read case study: ${cs.title}`}>
                  Read Case Study <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
