import type { Metadata } from "next";
import Link from "next/link";
import type { FormType, Prisma, SubmissionStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { SUBMISSION_ROLES, requirePageUser } from "@/lib/authz";
import { FORM_TYPES, SUBMISSION_STATUSES, formLabel, sourceLabel, statusLabel } from "@/lib/submissions";

export const metadata: Metadata = { title: "Form Submissions" };

const PER_PAGE = 50;
type Search = { status?: string; form?: string; q?: string; page?: string; deleted?: string };

export default async function SubmissionsPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requirePageUser(SUBMISSION_ROLES);
  const sp = await searchParams;
  const status = SUBMISSION_STATUSES.some((s) => s.value === sp.status) ? (sp.status as SubmissionStatus) : undefined;
  const form = FORM_TYPES.some((f) => f.value === sp.form) ? (sp.form as FormType) : undefined;
  const q = sp.q?.trim().slice(0, 100);
  const page = Math.max(1, Math.min(1000, Number(sp.page) || 1));

  const base: Prisma.FormSubmissionWhereInput = {
    ...(form ? { form } : {}),
    ...(q
      ? { OR: [{ name: { contains: q } }, { email: { contains: q.toLowerCase() } }, { phone: { contains: q } }, { company: { contains: q } }] }
      : {}),
  };
  // "All" hides spam; the Spam tab shows it.
  const where: Prisma.FormSubmissionWhereInput = { ...base, status: status ?? { not: "SPAM" } };

  const [rows, total, counts] = await Promise.all([
    db.formSubmission.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PER_PAGE,
      take: PER_PAGE,
      select: { id: true, form: true, source: true, name: true, email: true, phone: true, service: true, status: true, emailSent: true, createdAt: true },
    }),
    db.formSubmission.count({ where }),
    db.formSubmission.groupBy({ by: ["status"], where: base, _count: true }),
  ]);
  const countOf = (s: SubmissionStatus) => counts.find((c) => c.status === s)?._count ?? 0;
  const all = counts.reduce((n, c) => n + (c.status === "SPAM" ? 0 : c._count), 0);
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  const href = (over: Partial<Search>) => {
    const params = new URLSearchParams();
    const merged = { status, form, q, ...over };
    for (const [k, v] of Object.entries(merged)) if (v) params.set(k, String(v));
    const s = params.toString();
    return `/admin/submissions/${s ? `?${s}` : ""}`;
  };
  const exportParams = new URLSearchParams();
  if (status) exportParams.set("status", status);
  if (form) exportParams.set("form", form);
  if (q) exportParams.set("q", q);
  const exportHref = `/api/admin/submissions/export/${exportParams.size ? `?${exportParams}` : ""}`;

  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">Form Submissions{form && <span className="adm-muted"> — {formLabel(form)}</span>}</h1>
        <a className="adm-btn adm-push-right" href={exportHref}>Export CSV</a>
      </div>
      {sp.deleted && <p className="adm-ok">The submission was deleted.</p>}

      <div className="adm-filters">
        <nav className="adm-status-tabs">
          <Link href={href({ status: undefined, page: undefined })} aria-current={!status ? "page" : undefined}>All ({all})</Link>
          {SUBMISSION_STATUSES.map((s) => (
            <Link key={s.value} href={href({ status: s.value, page: undefined })} aria-current={status === s.value ? "page" : undefined}>
              {s.label} ({countOf(s.value)})
            </Link>
          ))}
        </nav>
        <form className="adm-row" action="/admin/submissions/">
          {status && <input type="hidden" name="status" value={status} />}
          <select name="form" defaultValue={form ?? ""} aria-label="Filter by form">
            <option value="">All forms</option>
            {FORM_TYPES.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
          <input name="q" defaultValue={q} placeholder="Name, email, phone or company" aria-label="Search submissions" />
          <button className="adm-btn">Filter</button>
        </form>
      </div>

      <table className="adm-table">
        <thead>
          <tr><th>From</th><th>Form</th><th>Service</th><th>Page</th><th>Status</th><th>Received</th></tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={6} className="adm-muted">No submissions found.</td></tr>}
          {rows.map((r) => (
            <tr key={r.id} className={r.status === "NEW" ? "adm-row-new" : undefined}>
              <td>
                <Link className="adm-strong" href={`/admin/submissions/${r.id}/`}>{r.name || r.email}</Link>
                <div className="adm-muted">{r.name ? r.email : null}{r.phone ? `${r.name ? " · " : ""}${r.phone}` : null}</div>
              </td>
              <td><Link href={href({ form: r.form, page: undefined })}>{formLabel(r.form)}</Link></td>
              <td>{r.service ?? "—"}</td>
              <td className="adm-muted">{sourceLabel(r.source)}</td>
              <td>
                <span className={`adm-badge adm-badge-sub-${r.status.toLowerCase()}`}>{statusLabel(r.status)}</span>
                {!r.emailSent && r.status !== "SPAM" && <div className="adm-field-error adm-small" title="The notification email to the team inbox was not sent.">Email not sent</div>}
              </td>
              <td className="adm-muted">{r.createdAt.toLocaleString()}</td>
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
