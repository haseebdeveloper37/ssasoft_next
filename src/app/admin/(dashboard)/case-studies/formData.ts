import "server-only";
import { db } from "@/lib/db";
import { emptyContent, readContent } from "@/lib/case-studies/content";
import type { CaseStudyFormValues } from "./CaseStudyForm";

export function emptyCaseStudy(): CaseStudyFormValues {
  return {
    title: "",
    slug: "",
    summary: "",
    clientName: "",
    industryName: "",
    status: "DRAFT",
    featured: false,
    sortOrder: 0,
    publishedAt: null,
    featuredImage: null,
    content: emptyContent(),
    seo: { title: "", description: "", noindex: false },
  };
}

export async function loadCaseStudy(id: string) {
  const cs = await db.caseStudy.findUnique({
    where: { id },
    include: { industry: { select: { name: true } }, featuredImage: { select: { id: true, url: true, alt: true } }, seo: true },
  });
  if (!cs) return null;
  const values: CaseStudyFormValues = {
    id: cs.id,
    title: cs.title,
    slug: cs.slug,
    summary: cs.summary ?? "",
    clientName: cs.clientName,
    industryName: cs.industry?.name ?? "",
    status: cs.status === "PUBLISHED" ? "PUBLISHED" : "DRAFT",
    featured: cs.featured,
    sortOrder: cs.sortOrder,
    publishedAt: cs.publishedAt?.toISOString() ?? null,
    featuredImage: cs.featuredImage ? { id: cs.featuredImage.id, url: cs.featuredImage.url, alt: cs.featuredImage.alt ?? "" } : null,
    content: readContent(cs.content),
    seo: { title: cs.seo?.title ?? "", description: cs.seo?.description ?? "", noindex: cs.seo?.noindex ?? false },
  };
  return { values, trashed: Boolean(cs.trashedAt) };
}

/** Existing industry names, offered as suggestions in the form. */
export async function loadIndustries() {
  return (await db.industry.findMany({ orderBy: { name: "asc" }, select: { name: true } })).map((i) => i.name);
}
