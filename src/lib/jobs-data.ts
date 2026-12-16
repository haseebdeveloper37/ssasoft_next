import "server-only";
import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import type { JobListing } from "@/lib/jobs";

/** A job is public while it is OPEN and its closing date (if any) hasn't passed. */
export const openJobWhere = (extra: Prisma.JobWhereInput = {}): Prisma.JobWhereInput => ({
  status: "OPEN",
  OR: [{ closesAt: null }, { closesAt: { gt: new Date() } }],
  ...extra,
});

/** Open positions for the careers page, newest first. */
export async function getOpenJobs(): Promise<JobListing[]> {
  const jobs = await db.job.findMany({
    where: openJobWhere(),
    orderBy: [{ postedAt: "desc" }, { createdAt: "desc" }],
    select: {
      id: true, title: true, slug: true, location: true, employmentType: true, workMode: true, postedAt: true,
    },
  });
  return jobs.map((j) => ({
    id: j.id,
    title: j.title,
    slug: j.slug,
    location: j.location,
    employmentType: j.employmentType,
    workMode: j.workMode,
    postedAt: j.postedAt?.toISOString() ?? null,
  }));
}

/**
 * A job for its public page. Closed jobs are still returned (the page says applications are closed,
 * which is better for candidates and search engines than a 404); drafts are not.
 */
export const getPublicJob = cache((slug: string) =>
  db.job.findFirst({
    where: { slug, status: { in: ["OPEN", "CLOSED"] } },
    include: { seo: true },
  }),
);

export const isAcceptingApplications = (job: { status: string; closesAt: Date | null }) =>
  job.status === "OPEN" && (!job.closesAt || job.closesAt > new Date());
