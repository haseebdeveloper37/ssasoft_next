import "server-only";
import type { JSONContent } from "@tiptap/react";
import { db } from "@/lib/db";
import type { JobFormValues } from "./JobForm";

export const emptyJob: JobFormValues = {
  title: "",
  slug: "",
  location: "",
  employmentType: "FULL_TIME",
  workMode: "ONSITE",
  education: "",
  experienceYears: "",
  description: null,
  requirements: null,
  status: "DRAFT",
  closesAt: null,
  postedAt: null,
  seo: { title: "", description: "", noindex: false },
};

export async function loadJob(id: string) {
  const job = await db.job.findUnique({
    where: { id },
    include: { seo: true, _count: { select: { applications: true } } },
  });
  if (!job) return null;
  const values: JobFormValues = {
    id: job.id,
    title: job.title,
    slug: job.slug,
    location: job.location,
    employmentType: job.employmentType,
    workMode: job.workMode,
    education: job.education ?? "",
    experienceYears: job.experienceYears === null ? "" : job.experienceYears.toString(),
    description: job.description as JSONContent,
    requirements: (job.requirements as JSONContent | null) ?? null,
    status: job.status,
    closesAt: job.closesAt?.toISOString() ?? null,
    postedAt: job.postedAt?.toISOString() ?? null,
    seo: { title: job.seo?.title ?? "", description: job.seo?.description ?? "", noindex: job.seo?.noindex ?? false },
  };
  return { values, applicationCount: job._count.applications, trashed: Boolean(job.trashedAt) };
}
