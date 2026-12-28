import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import AboutBreadcrumb from "@/components/about-us/AboutBreadcrumb";
import CareersProcess from "@/components/careers/CareersProcess";
import JobSearch from "@/components/careers/JobSearch";
import { getOpenJobs } from "@/lib/jobs-data";

// Cached and regenerated at most every 5 minutes; saving a job in the admin refreshes it immediately.
export const revalidate = 300;

const SEO = {
  title: "Careers",
  description:
    "Explore open positions at SSA Soft. Submit your application, meet our team and grow your career in software development.",
  path: "/careers/",
};

export const metadata: Metadata = pageMetadata(SEO);

export default async function CareersPage() {
  const jobs = await getOpenJobs();
  return (
    <main className="about-page">
      <JsonLd data={webPageJsonLd({ ...SEO, type: "WebPage", crumbs: [{ name: "Home", path: "/" }, { name: "Careers", path: SEO.path }] })} />
      <AboutBreadcrumb current="Careers" />
      <CareersProcess />
      <JobSearch jobs={jobs} />
    </main>
  );
}
