import type { Metadata } from "next";
import Link from "next/link";
import type { JobStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { HR_ROLES, requirePageUser } from "@/lib/authz";
import { EMPLOYMENT_TYPES, JOB_STATUSES, labelOf, WORK_MODES } from "@/lib/jobs";
import TrashActions from "@/components/admin/TrashActions";
import { deleteJob, restoreJob, trashJob } from "./actions";

export const metadata: Metadata = { title: "Jobs" };

type Search = { status?: string; q?: string };

export default async function JobsPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requirePageUser(HR_ROLES);
  const sp = await searchParams;
  const inTrash = sp.status === "TRASH";
  const status = !inTrash && JOB_STATUSES.some((s) => s.value === sp.status) ? (sp.status as JobStatus) : undefined;
  const q = sp.q?.trim().slice(0, 100);
  const where: Prisma.JobWhereInput = { trashedAt: inTrash ? { not: null } : null, status, ...(q ? { title: { contains: q } } : {}) };

  const [jobs, counts, newCounts, trashCount] = await Promise.all([
    db.job.findMany({
      where,
      orderBy: inTrash ? [{ trashedAt: "desc" }] : [{ status: "asc" }, { updatedAt: "desc" }],
      take: 200,
      select: {
        id: true, title: true, status: true, trashedAt: true, statusBeforeTrash: true, location: true, employmentType: true, workMode: true, postedAt: true, closesAt: true,
        _count: { select: { applications: true } },
      },
    }),
    db.job.groupBy({ by: ["status"], _count: true, where: { trashedAt: null } }),
    db.application.groupBy({ by: ["jobId"], where: { status: "NEW" }, _count: true }),
    db.job.count({ where: { trashedAt: { not: null } } }),
  ]);
  const newByJob = new Map(newCounts.map((c) => [c.jobId, c._count]));
  const total = counts.reduce((n, c) => n + c._count, 0);
  const now = new Date();

  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">{inTrash ? "Jobs: Trash" : "Jobs"}</h1>
        <Link className="adm-btn adm-btn-primary" href="/admin/jobs/new/">Add New Job</Link>
      </div>

      {inTrash && (
        <p className="adm-muted">
          Jobs in the Trash are hidden from the careers page and don&apos;t accept applications. Restore one to put it back with its previous status, or delete it permanently.
        </p>
      )}

      <div className="adm-filters">
        <nav className="adm-status-tabs">
          <Link href="/admin/jobs/" aria-current={!status && !inTrash ? "page" : undefined}>All ({total})</Link>
          {counts.map((c) => (
            <Link key={c.status} href={`/admin/jobs/?status=${c.status}`} aria-current={status === c.status ? "page" : undefined}>
              {labelOf(JOB_STATUSES, c.status)} ({c._count})
            </Link>
          ))}
          {trashCount > 0 && (
            <Link href="/admin/jobs/?status=TRASH" className="adm-tab-trash" aria-current={inTrash ? "page" : undefined}>Trash ({trashCount})</Link>
          )}
        </nav>
        <form className="adm-row" action="/admin/jobs/">
          {(status || inTrash) && <input type="hidden" name="status" value={inTrash ? "TRASH" : status} />}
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
            <tr><td colSpan={5} className="adm-muted">
              {inTrash ? "The Trash is empty." : <>No jobs found. <Link href="/admin/jobs/new/">Post your first job</Link>.</>}
            </td></tr>
          )}
          {jobs.map((j) => {
            const expired = j.status === "OPEN" && j.closesAt && j.closesAt <= now;
            const fresh = newByJob.get(j.id) ?? 0;
            return (
              <tr key={j.id}>
                <td>
                  {inTrash
                    ? <span className="adm-strong">{j.title}</span>
                    : <Link className="adm-strong" href={`/admin/jobs/${j.id}/`}>{j.title}</Link>}
                  <div className="adm-muted">{j.location}</div>
                  <TrashActions
                    id={j.id} noun="job" trashed={inTrash}
                    onTrash={trashJob} onRestore={restoreJob} onDelete={deleteJob}
                    deleteBlockedReason={inTrash && j._count.applications > 0 ? "Has applications, so it can't be permanently deleted." : undefined}
                  />
                </td>
                <td>{labelOf(EMPLOYMENT_TYPES, j.employmentType)}<div className="adm-muted">{labelOf(WORK_MODES, j.workMode)}</div></td>
                <td>
                  {inTrash
                    ? <span className="adm-muted">Was {labelOf(JOB_STATUSES, j.statusBeforeTrash ?? "DRAFT")}</span>
                    : <span className={`adm-badge adm-badge-job-${j.status.toLowerCase()}`}>{labelOf(JOB_STATUSES, j.status)}</span>}
                  {expired && <div className="adm-field-error">Past closing date</div>}
                </td>
                <td>
                  <Link href={`/admin/applications/?job=${j.id}`}>{j._count.applications}</Link>
                  {fresh > 0 && <span className="adm-count-new">{fresh} new</span>}
                </td>
                <td className="adm-muted">
                  {inTrash && j.trashedAt && <>Trashed {j.trashedAt.toLocaleDateString()}<br /></>}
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
