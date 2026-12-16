import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { APPLICATION_DELETE_ROLES, HR_ROLES, requirePageUser } from "@/lib/authz";
import { APPLICATION_STATUSES, EMPLOYMENT_TYPES, labelOf, noticeLabel, WORK_MODES } from "@/lib/jobs";
import ReviewForm from "../ReviewForm";
import { deleteApplication } from "../actions";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";

export const metadata: Metadata = { title: "Application" };

const ACTION_LABEL: Record<string, string> = {
  "application.submit": "Application received",
  "application.status_change": "Status changed",
  "application.notes_update": "Notes updated",
  "application.resume_download": "Resume downloaded",
};

const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

export default async function ApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requirePageUser(HR_ROLES);
  const { id } = await params;
  const app = await db.application.findUnique({
    where: { id },
    include: { job: { select: { id: true, title: true, employmentType: true, workMode: true, location: true } } },
  });
  if (!app) notFound();

  const [history, otherApps] = await Promise.all([
    db.auditLog.findMany({
      where: { entityType: "Application", entityId: app.id },
      orderBy: { createdAt: "desc" },
      take: 100,
      include: { actor: { select: { name: true } } },
    }),
    db.application.findMany({
      where: { email: app.email, id: { not: app.id } },
      select: { id: true, createdAt: true, status: true, job: { select: { title: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const rows: [string, React.ReactNode][] = [
    ["Email", <a key="e" href={`mailto:${app.email}`}>{app.email}</a>],
    ["Phone", app.phone ? <a key="p" href={`tel:${app.phone.replace(/[^\d+]/g, "")}`}>{app.phone}</a> : "—"],
    ["Total experience", app.totalExperience !== null ? `${app.totalExperience.toString()} years` : "—"],
    ["Notice period", noticeLabel(app.noticePeriodDays)],
    ["Expected salary", app.expectedSalary !== null ? `${app.salaryCurrency ?? ""} ${app.expectedSalary.toLocaleString()} / month`.trim() : "—"],
    ["Applied", app.createdAt.toLocaleString()],
    ["Privacy consent", app.consentAt ? app.consentAt.toLocaleString() : "—"],
  ];

  return (
    <>
      <p><Link href={`/admin/applications/?job=${app.job.id}`}>← Applications for {app.job.title}</Link></p>
      <div className="adm-page-head">
        <h1 className="adm-h1">{app.name}</h1>
        <span className={`adm-badge adm-badge-app-${app.status.toLowerCase()}`}>{labelOf(APPLICATION_STATUSES, app.status)}</span>
      </div>

      <div className="adm-post-form">
        <div className="adm-post-main">
          <section className="adm-box">
            <h2>Candidate</h2>
            <dl className="adm-dl">
              {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </section>

          <section className="adm-box">
            <h2>Resume</h2>
            <div className="adm-row">
              <a className="adm-btn adm-btn-primary" href={`/api/admin/applications/${app.id}/resume/`}>Download resume</a>
              <span className="adm-muted">{app.resumeFileName} · {formatSize(app.resumeSize)}</span>
            </div>
            <p className="adm-muted">Resumes are stored privately. Every download is recorded below.</p>
          </section>

          <section className="adm-box">
            <h2>Cover letter</h2>
            {app.coverLetter ? <p className="adm-pre">{app.coverLetter}</p> : <p className="adm-muted">No cover letter.</p>}
          </section>

          <section className="adm-box">
            <h2>Activity</h2>
            <ul className="adm-timeline">
              {history.map((h) => {
                const change = h.changes as { status?: { from: string; to: string } } | null;
                return (
                  <li key={h.id}>
                    <strong>{ACTION_LABEL[h.action] ?? h.action}</strong>
                    {change?.status && <> : {labelOf(APPLICATION_STATUSES, change.status.from as never)} → {labelOf(APPLICATION_STATUSES, change.status.to as never)}</>}
                    <span className="adm-muted"> · {h.actor?.name ?? "Candidate"} · {h.createdAt.toLocaleString()}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <aside className="adm-post-side">
          <ReviewForm id={app.id} status={app.status} notes={app.notes ?? ""} />

          <section className="adm-box">
            <h2>Position</h2>
            <p><Link className="adm-strong" href={`/admin/jobs/${app.job.id}/`}>{app.job.title}</Link></p>
            <p className="adm-muted">
              {app.job.location}<br />
              {labelOf(EMPLOYMENT_TYPES, app.job.employmentType)} · {labelOf(WORK_MODES, app.job.workMode)}
            </p>
          </section>

          {otherApps.length > 0 && (
            <section className="adm-box">
              <h2>Other applications from this email</h2>
              <ul className="adm-plain-list">
                {otherApps.map((o) => (
                  <li key={o.id}>
                    <Link href={`/admin/applications/${o.id}/`}>{o.job.title}</Link>
                    <span className="adm-muted"> · {labelOf(APPLICATION_STATUSES, o.status)} · {o.createdAt.toLocaleDateString()}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {APPLICATION_DELETE_ROLES.includes(user.role) && (
            <section className="adm-box">
              <h2>Delete</h2>
              <p className="adm-muted">Permanently removes this application and its resume file, e.g. for a data-deletion request.</p>
              <form action={deleteApplication}>
                <input type="hidden" name="id" value={app.id} />
                <ConfirmSubmit message="Permanently delete this application and its resume? This cannot be undone.">Delete application permanently</ConfirmSubmit>
              </form>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}
