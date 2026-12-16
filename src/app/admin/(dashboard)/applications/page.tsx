import type { Metadata } from "next";
import Link from "next/link";
import type { ApplicationStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { HR_ROLES, requirePageUser } from "@/lib/authz";
import { APPLICATION_STATUSES, labelOf, noticeLabel } from "@/lib/jobs";

export const metadata: Metadata = { title: "Applications" };

const PER_PAGE = 50;
type Search = { status?: string; job?: string; q?: string; page?: string; deleted?: string };

export default async function ApplicationsPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requirePageUser(HR_ROLES);
  const sp = await searchParams;
  const status = APPLICATION_STATUSES.some((s) => s.value === sp.status) ? (sp.status as ApplicationStatus) : undefined;
  const jobId = sp.job && /^c[a-z0-9]{20,30}$/.test(sp.job) ? sp.job : undefined;
  const q = sp.q?.trim().slice(0, 100);
  const page = Math.max(1, Math.min(1000, Number(sp.page) || 1));

  const base: Prisma.ApplicationWhereInput = {
    ...(jobId ? { jobId } : {}),
    ...(q ? { OR: [{ name: { contains: q } }, { email: { contains: q.toLowerCase() } }] } : {}),
  };
  const where: Prisma.ApplicationWhereInput = { ...base, status };

  const [apps, total, counts, jobs] = await Promise.all([
    db.application.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PER_PAGE,
      take: PER_PAGE,
      select: {
        id: true, name: true, email: true, status: true, createdAt: true, totalExperience: true,
        noticePeriodDays: true, expectedSalary: true, salaryCurrency: true,
        job: { select: { id: true, title: true } },
      },
    }),
    db.application.count({ where }),
    db.application.groupBy({ by: ["status"], where: base, _count: true }),
    db.job.findMany({ select: { id: true, title: true, status: true }, orderBy: [{ status: "asc" }, { title: "asc" }] }),
  ]);
  const countOf = (s: ApplicationStatus) => counts.find((c) => c.status === s)?._count ?? 0;
  const all = counts.reduce((n, c) => n + c._count, 0);
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  const href = (over: Partial<Search>) => {
    const params = new URLSearchParams();
    const merged = { status, job: jobId, q, ...over };
    for (const [k, v] of Object.entries(merged)) if (v) params.set(k, String(v));
    const s = params.toString();
    return `/admin/applications/${s ? `?${s}` : ""}`;
  };
  const selectedJob = jobs.find((j) => j.id === jobId);

  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">Applications{selectedJob && <span className="adm-muted"> — {selectedJob.title}</span>}</h1>
      </div>
      {sp.deleted && <p className="adm-ok">The application and its resume were deleted.</p>}

      <div className="adm-filters">
        <nav className="adm-status-tabs">
          <Link href={href({ status: undefined, page: undefined })} aria-current={!status ? "page" : undefined}>All ({all})</Link>
          {APPLICATION_STATUSES.map((s) => (
            <Link key={s.value} href={href({ status: s.value, page: undefined })} aria-current={status === s.value ? "page" : undefined}>
              {s.label} ({countOf(s.value)})
            </Link>
          ))}
        </nav>
        <form className="adm-row" action="/admin/applications/">
          {status && <input type="hidden" name="status" value={status} />}
          <select name="job" defaultValue={jobId ?? ""} aria-label="Filter by job">
            <option value="">All jobs</option>
            {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}{j.status !== "OPEN" ? ` (${j.status.toLowerCase()})` : ""}</option>)}
          </select>
          <input name="q" defaultValue={q} placeholder="Name or email" aria-label="Search by name or email" />
          <button className="adm-btn">Filter</button>
        </form>
      </div>

      <table className="adm-table">
        <thead>
          <tr><th>Candidate</th><th>Job</th><th>Experience</th><th>Notice</th><th>Expected salary</th><th>Status</th><th>Applied</th></tr>
        </thead>
        <tbody>
          {apps.length === 0 && <tr><td colSpan={7} className="adm-muted">No applications found.</td></tr>}
          {apps.map((a) => (
            <tr key={a.id} className={a.status === "NEW" ? "adm-row-new" : undefined}>
              <td>
                <Link className="adm-strong" href={`/admin/applications/${a.id}/`}>{a.name}</Link>
                <div className="adm-muted">{a.email}</div>
              </td>
              <td><Link href={href({ job: a.job.id, page: undefined })}>{a.job.title}</Link></td>
              <td>{a.totalExperience !== null ? `${a.totalExperience.toString()} yrs` : "—"}</td>
              <td>{noticeLabel(a.noticePeriodDays)}</td>
              <td>{a.expectedSalary !== null ? `${a.salaryCurrency ?? ""} ${a.expectedSalary.toLocaleString()}`.trim() : "—"}</td>
              <td><span className={`adm-badge adm-badge-app-${a.status.toLowerCase()}`}>{labelOf(APPLICATION_STATUSES, a.status)}</span></td>
              <td className="adm-muted">{a.createdAt.toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {totalPages > 1 && (
        <nav className="adm-row adm-pager" aria-label="Pages">
          {page > 1 && <Link className="adm-btn" href={href({ page: String(page - 1) })}>← Newer</Link>}
          <span className="adm-muted">Page {page} of {totalPages}</span>
          {page < totalPages && <Link className="adm-btn" href={href({ page: String(page + 1) })}>Older →</Link>}
        </nav>
      )}
    </>
  );
}
