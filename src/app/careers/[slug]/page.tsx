import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Briefcase, CalendarClock, GraduationCap, MapPin, Monitor } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import BlogBreadcrumb from "@/components/blog/BlogBreadcrumb";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";
import { renderEditorContent } from "@/lib/editor/render";
import { getPublicJob, isAcceptingApplications } from "@/lib/jobs-data";
import { htmlToText, summarize } from "@/lib/blog-data";
import { EMPLOYMENT_TYPES, jobPath, labelOf, WORK_MODES } from "@/lib/jobs";
import ApplyForm from "./ApplyForm";
import "../../blog/blog.css"; // article prose + breadcrumb styles
import "../careers-job.css";

// Cached and regenerated at most every 5 minutes; saving the job in the admin refreshes it immediately.
export const revalidate = 300;
export const generateStaticParams = async () => [];

type Params = { params: Promise<{ slug: string }> };

const safeHtml = (json: unknown) => {
  try {
    return renderEditorContent(json).html; // re-sanitised on render
  } catch {
    return "";
  }
};

// Google JobPosting uses INTERN (not INTERNSHIP).
const GOOGLE_EMPLOYMENT = { FULL_TIME: "FULL_TIME", PART_TIME: "PART_TIME", INTERNSHIP: "INTERN" } as const;

const formatDate = (d: Date) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const job = await getPublicJob((await params).slug);
  if (!job) return {};
  const path = jobPath(job.slug);
  const title = job.seo?.title || `${job.title} — ${labelOf(EMPLOYMENT_TYPES, job.employmentType)} Job`;
  const description = job.seo?.description || summarize(null, safeHtml(job.description), 160);
  const closed = !isAcceptingApplications(job);
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: path, title, description, images: [DEFAULT_OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE.url] },
    // Closed jobs stay reachable for candidates but drop out of search results.
    ...(job.seo?.noindex || closed ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function JobPage({ params }: Params) {
  const job = await getPublicJob((await params).slug);
  if (!job) notFound();

  const descriptionHtml = safeHtml(job.description);
  const requirementsHtml = job.requirements ? safeHtml(job.requirements) : "";
  const open = isAcceptingApplications(job);
  const path = jobPath(job.slug);

  const jsonLd = open && {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: descriptionHtml + (requirementsHtml ? `<h3>Requirements</h3>${requirementsHtml}` : ""),
    identifier: { "@type": "PropertyValue", name: SITE_NAME, value: job.id },
    datePosted: (job.postedAt ?? job.createdAt).toISOString(),
    ...(job.closesAt ? { validThrough: job.closesAt.toISOString() } : {}),
    employmentType: GOOGLE_EMPLOYMENT[job.employmentType],
    hiringOrganization: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, sameAs: SITE_URL, logo: `${SITE_URL}/images/ssasoft-logo.webp` },
    ...(job.workMode === "REMOTE"
      ? { jobLocationType: "TELECOMMUTE" }
      : { jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location } } }),
    ...(job.experienceYears !== null
      ? { experienceRequirements: { "@type": "OccupationalExperienceRequirements", monthsOfExperience: Math.round(Number(job.experienceYears) * 12) } }
      : {}),
    ...(job.education ? { educationRequirements: job.education } : {}),
    url: `${SITE_URL}${path}`,
  };

  const facts: [React.ReactNode, string, string][] = [
    [<MapPin key="l" size={18} />, "Location", job.location],
    [<Briefcase key="t" size={18} />, "Job type", labelOf(EMPLOYMENT_TYPES, job.employmentType)],
    [<Monitor key="w" size={18} />, "Work mode", labelOf(WORK_MODES, job.workMode)],
    ...(job.experienceYears !== null ? [[<Briefcase key="e" size={18} />, "Experience", `${job.experienceYears.toString()}+ years`] as [React.ReactNode, string, string]] : []),
    ...(job.education ? [[<GraduationCap key="g" size={18} />, "Education", job.education] as [React.ReactNode, string, string]] : []),
    ...(job.closesAt ? [[<CalendarClock key="c" size={18} />, open ? "Apply by" : "Closed on", formatDate(job.closesAt)] as [React.ReactNode, string, string]] : []),
  ];

  return (
    <main className="about-page job-page">
      {jsonLd && <JsonLd data={jsonLd} />}
      <BlogBreadcrumb crumbs={[{ name: "Careers", path: "/careers/" }, { name: job.title, path }]} />

      <div className="job-container">
        <header className="job-head">
          <h1>{job.title}</h1>
          <p className="job-tags">
            <span>{labelOf(EMPLOYMENT_TYPES, job.employmentType)}</span>
            <span>{labelOf(WORK_MODES, job.workMode)}</span>
            <span>{job.location}</span>
          </p>
          {open ? (
            <a className="job-apply-btn" href="#apply">Apply now</a>
          ) : (
            <p className="job-closed" role="status">This position is no longer accepting applications. <Link href="/careers/">See open positions</Link>.</p>
          )}
        </header>

        <div className="job-layout">
          <article className="job-body">
            <section aria-labelledby="job-about">
              <h2 id="job-about">About the role</h2>
              <div className="blog-prose job-prose" dangerouslySetInnerHTML={{ __html: descriptionHtml }} />
            </section>
            {requirementsHtml && htmlToText(requirementsHtml) && (
              <section aria-labelledby="job-req">
                <h2 id="job-req">Requirements</h2>
                <div className="blog-prose job-prose" dangerouslySetInnerHTML={{ __html: requirementsHtml }} />
              </section>
            )}
          </article>

          <aside className="job-facts" aria-label="Job details">
            <h2>Job details</h2>
            <dl>
              {facts.map(([icon, k, v]) => (
                <div key={k}><dt>{icon}{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </aside>
        </div>

        {open && (
          <section id="apply" className="job-apply" aria-labelledby="apply-heading">
            <h2 id="apply-heading">Apply for this position</h2>
            <p className="job-apply-intro">Fill in the form below and attach your resume. We review every application and will contact you if your profile matches.</p>
            <ApplyForm jobId={job.id} jobTitle={job.title} />
          </section>
        )}
      </div>
    </main>
  );
}
