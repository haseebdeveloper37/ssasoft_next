import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { CASE_STUDY_ROLES, requirePageUser } from "@/lib/authz";
import TrashActions from "@/components/admin/TrashActions";
import { caseStudyPath } from "@/lib/case-studies/data";
import { deleteCaseStudy, restoreCaseStudy, trashCaseStudy } from "./actions";

export const metadata: Metadata = { title: "Case Studies" };

type Search = { status?: string; q?: string };
const STATUS_LABEL = { DRAFT: "Draft", PUBLISHED: "Published", SCHEDULED: "Scheduled", ARCHIVED: "Archived" } as const;

export default async function CaseStudiesAdminPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requirePageUser(CASE_STUDY_ROLES);
  const sp = await searchParams;
  const inTrash = sp.status === "TRASH";
  const status = !inTrash && (sp.status === "DRAFT" || sp.status === "PUBLISHED") ? sp.status : undefined;
  const q = sp.q?.trim().slice(0, 100);
  const where: Prisma.CaseStudyWhereInput = {
    trashedAt: inTrash ? { not: null } : null,
    status,
    ...(q ? { OR: [{ title: { contains: q } }, { clientName: { contains: q } }] } : {}),
  };

  const [rows, counts, trashCount] = await Promise.all([
    db.caseStudy.findMany({
      where,
      orderBy: inTrash ? [{ trashedAt: "desc" }] : [{ featured: "desc" }, { sortOrder: "asc" }, { updatedAt: "desc" }],
      take: 200,
      select: {
        id: true, title: true, slug: true, clientName: true, status: true, featured: true, sortOrder: true,
        publishedAt: true, updatedAt: true, trashedAt: true, statusBeforeTrash: true,
        industry: { select: { name: true } },
      },
    }),
    db.caseStudy.groupBy({ by: ["status"], _count: true, where: { trashedAt: null } }),
    db.caseStudy.count({ where: { trashedAt: { not: null } } }),
  ]);
  const total = counts.reduce((n, c) => n + c._count, 0);

  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">{inTrash ? "Case Studies: Trash" : "Case Studies"}</h1>
        <Link className="adm-btn adm-btn-primary" href="/admin/case-studies/new/">Add New Case Study</Link>
      </div>
      {inTrash && <p className="adm-muted">Case studies in the Trash are hidden from the site. Restore one to put it back with its previous status, or delete it permanently.</p>}

      <div className="adm-filters">
        <nav className="adm-status-tabs">
          <Link href="/admin/case-studies/" aria-current={!status && !inTrash ? "page" : undefined}>All ({total})</Link>
          {counts.map((c) => (
            <Link key={c.status} href={`/admin/case-studies/?status=${c.status}`} aria-current={status === c.status ? "page" : undefined}>
              {STATUS_LABEL[c.status]} ({c._count})
            </Link>
          ))}
          {trashCount > 0 && (
            <Link href="/admin/case-studies/?status=TRASH" className="adm-tab-trash" aria-current={inTrash ? "page" : undefined}>Trash ({trashCount})</Link>
          )}
        </nav>
        <form className="adm-row" action="/admin/case-studies/">
          {(status || inTrash) && <input type="hidden" name="status" value={inTrash ? "TRASH" : status} />}
          <input name="q" defaultValue={q} placeholder="Search case studies" aria-label="Search case studies" />
          <button className="adm-btn">Search</button>
        </form>
      </div>

      <table className="adm-table">
        <thead><tr><th>Title</th><th>Client</th><th>Industry</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={5} className="adm-muted">
              {inTrash ? "The Trash is empty." : <>No case studies yet. <Link href="/admin/case-studies/new/">Add your first case study</Link>.</>}
            </td></tr>
          )}
          {rows.map((r) => (
            <tr key={r.id}>
              <td>
                {inTrash ? <span className="adm-strong">{r.title}</span> : <Link className="adm-strong" href={`/admin/case-studies/${r.id}/`}>{r.title}</Link>}
                {r.featured && !inTrash && <span className="adm-muted"> · Featured</span>}
                <div className="adm-row">
                  <TrashActions id={r.id} noun="case study" trashed={inTrash} onTrash={trashCaseStudy} onRestore={restoreCaseStudy} onDelete={deleteCaseStudy} />
                  {!inTrash && r.status === "PUBLISHED" && <a className="adm-cs-view" href={caseStudyPath(r.slug)} target="_blank" rel="noopener">View ↗</a>}
                </div>
              </td>
              <td>{r.clientName}</td>
              <td>{r.industry?.name ?? "—"}</td>
              <td>
                {inTrash
                  ? <span className="adm-muted">Was {STATUS_LABEL[r.statusBeforeTrash ?? "DRAFT"]}</span>
                  : <span className={`adm-badge adm-badge-${r.status.toLowerCase()}`}>{STATUS_LABEL[r.status]}</span>}
              </td>
              <td className="adm-muted">
                {inTrash && r.trashedAt ? <>Trashed<br />{r.trashedAt.toLocaleDateString()}</>
                : r.status === "PUBLISHED" && r.publishedAt ? <>Published<br />{r.publishedAt.toLocaleDateString()}</>
                : <>Last modified<br />{r.updatedAt.toLocaleDateString()}</>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
