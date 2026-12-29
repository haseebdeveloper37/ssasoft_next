import type { MetadataRoute } from "next";
import {
  aiDevelopment,
  aiSubPages,
  customSoftwareSubPages,
  digitalMarketingSubPages,
  ecommerceSubPages,
  mobileAppSubPages,
  webDevelopmentSubPages,
} from "@/lib/ai-pages";
import { customSoftwareDevelopment } from "@/lib/ai-pages/custom-software-development";
import { digitalMarketing } from "@/lib/ai-pages/digital-marketing";
import { ecommerceDevelopment } from "@/lib/ai-pages/ecommerce-development";
import { mobileAppDevelopment } from "@/lib/ai-pages/mobile-app-development";
import { webDevelopment } from "@/lib/ai-pages/web-development";
import { SITE_URL } from "@/lib/seo";
import { BLOG_PATH, categoryPath, postPath } from "@/lib/blog";
import { getSitemapEntries } from "@/lib/blog-data";
import { db } from "@/lib/db";
import { openJobWhere } from "@/lib/jobs-data";
import { jobPath } from "@/lib/jobs";
import { caseStudyPath, getCaseStudySitemapEntries } from "@/lib/case-studies/data";

// Rebuilt at most hourly; publishing a post also refreshes it (see admin post actions).
export const revalidate = 3600;

// Only pages with real content are listed; placeholder service pages are noindex.
const staticPages = ["/", "/about-us/", "/services/", "/careers/", "/contact-us/", "/case-studies/", "/privacy-policy/", "/terms-of-service/"];

const servicePages = [
  aiDevelopment,
  customSoftwareDevelopment,
  mobileAppDevelopment,
  webDevelopment,
  ecommerceDevelopment,
  digitalMarketing,
  ...[aiSubPages, customSoftwareSubPages, mobileAppSubPages, webDevelopmentSubPages, ecommerceSubPages, digitalMarketingSubPages].flatMap(
    (record) => Object.values(record),
  ),
].map((page) => page.path);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [...new Set([...staticPages, ...servicePages])].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.split("/").filter(Boolean).length <= 2 ? 0.8 : 0.6,
  }));

  // Blog: indexable published posts and categories that have posts. If the database is
  // unreachable (e.g. during a build without DB access) the static pages are still returned.
  try {
    const { posts, categories } = await getSitemapEntries();
    pages.push(
      { url: `${SITE_URL}${BLOG_PATH}`, changeFrequency: "daily", priority: 0.8, lastModified: posts[0]?.updatedAt },
      ...categories.map((c) => ({ url: `${SITE_URL}${categoryPath(c.slug)}`, changeFrequency: "weekly" as const, priority: 0.5 })),
      ...posts.map((p) => ({ url: `${SITE_URL}${postPath(p.slug)}`, lastModified: p.updatedAt, changeFrequency: "monthly" as const, priority: 0.7 })),
    );
  } catch (err) {
    console.error("[sitemap] blog entries skipped:", err);
  }
  try {
    const jobs = await db.job.findMany({
      where: openJobWhere({ OR: [{ seo: null }, { seo: { noindex: false } }] }),
      select: { slug: true, updatedAt: true },
    });
    pages.push(...jobs.map((j) => ({ url: `${SITE_URL}${jobPath(j.slug)}`, lastModified: j.updatedAt, changeFrequency: "weekly" as const, priority: 0.6 })));
  } catch (err) {
    console.error("[sitemap] job entries skipped:", err);
  }
  try {
    const caseStudies = await getCaseStudySitemapEntries();
    pages.push(...caseStudies.map((c) => ({ url: `${SITE_URL}${caseStudyPath(c.slug)}`, lastModified: c.updatedAt, changeFrequency: "monthly" as const, priority: 0.7 })));
  } catch (err) {
    console.error("[sitemap] case study entries skipped:", err);
  }
  return pages;
}
