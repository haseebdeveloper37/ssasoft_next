import "server-only";
import { cache } from "react";
import { db } from "@/lib/db";
import { readContent } from "./content";

export const CASE_STUDIES_PATH = "/case-studies/";
export const caseStudyPath = (slug: string) => `/case-studies/${slug}/`;

/** Only published case studies that aren't in the Trash are public (trashing also sets DRAFT; this is a second guard). */
const publicWhere = { status: "PUBLISHED" as const, trashedAt: null };

/** Cards for the archive page: featured first, then manual order, then newest. */
export async function getCaseStudyCards() {
  const rows = await db.caseStudy.findMany({
    where: publicWhere,
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { publishedAt: "desc" }],
    select: {
      id: true, title: true, slug: true, summary: true, clientName: true, showClientName: true,
      industry: { select: { name: true, slug: true } },
      featuredImage: { select: { url: true, alt: true, width: true, height: true } },
    },
  });
  return rows;
}
export type CaseStudyCard = Awaited<ReturnType<typeof getCaseStudyCards>>[number];

export const getPublicCaseStudy = cache(async (slug: string) => {
  const cs = await db.caseStudy.findFirst({
    where: { slug, ...publicWhere },
    include: {
      industry: { select: { name: true, slug: true } },
      featuredImage: { select: { url: true, alt: true, width: true, height: true } },
      seo: { include: { ogImage: { select: { url: true, width: true, height: true, alt: true } } } },
    },
  });
  return cs ? { ...cs, sections: readContent(cs.content) } : null;
});

/** Other published case studies for "More case studies", same industry first. */
export async function getRelatedCaseStudies(id: string, industrySlug: string | undefined, take = 3) {
  const rows = await db.caseStudy.findMany({
    where: { ...publicWhere, NOT: { id } },
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { publishedAt: "desc" }],
    take: 12,
    select: {
      id: true, title: true, slug: true, summary: true,
      industry: { select: { name: true, slug: true } },
      featuredImage: { select: { url: true, alt: true, width: true, height: true } },
    },
  });
  return rows.sort((a, b) => Number(b.industry?.slug === industrySlug) - Number(a.industry?.slug === industrySlug)).slice(0, take);
}

export async function getCaseStudySitemapEntries() {
  return db.caseStudy.findMany({
    where: { ...publicWhere, OR: [{ seo: null }, { seo: { noindex: false } }] },
    select: { slug: true, updatedAt: true },
  });
}
