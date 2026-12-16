import type { Metadata } from "next";
import Link from "next/link";
import type { JobStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { HR_ROLES, requirePageUser } from "@/lib/authz";
import { EMPLOYMENT_TYPES, JOB_STATUSES, labelOf, WORK_MODES } from "@/lib/jobs";

export const metadata: Metadata = { title: "Jobs" };

type Search = { status?: string; q?: string };

export default async function JobsPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requirePageUser(HR_ROLES);
  const sp = await searchParams;
  const status = JOB_STATUSES.some((s) => s.value === sp.status) ? (sp.status as JobStatus) : undefined;
  const q = sp.q?.trim().slice(0, 100);
  const where: Prisma.JobWhereInput = { status, ...(q ? { title: { contains: q } } : {}) };

  const [jobs, counts, newCounts] = await Promise.all([
    db.job.findMany({
      where,
      orderBy: [{ status: "asc" }, { updatedAt: "desc" }],
      take: 200,
      select: {
        id: true, title: true, status: true, location: true, employmentType: true, workMode: true, postedAt: true, closesAt: true,
        _count: { select: { applications: true } },
      },
    }),
    db.job.groupBy({ by: ["status"], _count: true }),
    db.application.groupBy({ by: ["jobId"], where: { status: "NEW" }, _count: true }),
  ]);
  const newByJob = new Map(newCounts.map((c) => [c.jobId, c._count]));
  const total = counts.reduce((n, c) => n + c._count, 0);
  const now = new Date();

  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">Jobs</h1>
        <Link className="adm-btn adm-btn-primary" href="/admin/jobs/new/">Add New Job</Link>
      </div>

      <div className="adm-filters">
        <nav className="adm-status-tabs">
          <Link href="/admin/jobs/" aria-current={!status ? "page" : undefined}>All ({total})</Link>
          {counts.map((c) => (
            <Link key={c.status} href={`/admin/jobs/?status=${c.status}`} aria-current={status === c.status ? "page" : undefined}>
              {labelOf(JOB_STATUSES, c.status)} ({c._count})
            </Link>
          ))}
        </nav>
        <form className="adm-row" action="/admin/jobs/">
          {status && <input type="hidden" name="status" value={status} />}
          <input name="q" defaultValue={q} placeholder="Search jobs" aria-label="Search jobs" />
          <button className="adm-btn">Search</button>
        </form>
      </div>

      <table className="adm-table">
        <thead>
          <tr><th>Title</th><th>Type</th><th>Status</th><th>Applications</th><th>Dates</th></tr>
        </thead>
        <tbody>
          {jobs.length === 0 && (
            <tr><td colSpan={6} className="adm-muted">No jobs found. <Link href="/admin/jobs/new/">Post your first job</Link>.</td></tr>
          )}
          {jobs.map((j) => {
            const expired = j.status === "OPEN" && j.closesAt && j.closesAt <= now;
            const fresh = newByJob.get(j.id) ?? 0;
            return (
              <tr key={j.id}>
                <td>
                  <Link className="adm-strong" href={`/admin/jobs/${j.id}/`}>{j.title}</Link>
                  <div className="adm-muted">{j.location}</div>
                </td>
                <td>{labelOf(EMPLOYMENT_TYPES, j.employmentType)}<div className="adm-muted">{labelOf(WORK_MODES, j.workMode)}</div></td>
                <td>
                  <span className={`adm-badge adm-badge-job-${j.status.toLowerCase()}`}>{labelOf(JOB_STATUSES, j.status)}</span>
                  {expired && <div className="adm-field-error">Past closing date</div>}
                </td>
                <td>
                  <Link href={`/admin/applications/?job=${j.id}`}>{j._count.applications}</Link>
                  {fresh > 0 && <span className="adm-count-new">{fresh} new</span>}
                </td>
                <td className="adm-muted">
                  {j.postedAt ? <>Posted {j.postedAt.toLocaleDateString()}</> : "Not posted"}
                  {j.closesAt && <><br />Closes {j.closesAt.toLocaleDateString()}</>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
