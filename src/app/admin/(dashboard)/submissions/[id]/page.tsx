import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { SUBMISSION_ROLES, requirePageUser } from "@/lib/authz";
import { formLabel, sourceLabel, statusLabel } from "@/lib/submissions";
import type { SubmissionStatus } from "@prisma/client";
import FollowUpForm from "../FollowUpForm";
import { deleteSubmission } from "../actions";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";

export const metadata: Metadata = { title: "Form Submission" };

const ACTION_LABEL: Record<string, string> = {
  "submission.status_change": "Status changed",
  "submission.notes_update": "Notes updated",
};

export default async function SubmissionPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePageUser(SUBMISSION_ROLES);
  const { id } = await params;
  const sub = await db.formSubmission.findUnique({ where: { id } });
  if (!sub) notFound();

  const [history, others] = await Promise.all([
    db.auditLog.findMany({
      where: { entityType: "FormSubmission", entityId: sub.id },
      orderBy: { createdAt: "desc" },
      take: 100,
      include: { actor: { select: { name: true } } },
    }),
    db.formSubmission.findMany({
      where: { email: sub.email, id: { not: sub.id } },
      select: { id: true, form: true, service: true, status: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  const rows: [string, React.ReactNode][] = [
    ["Name", sub.name ?? "—"],
    ["Email", <a key="e" href={`mailto:${sub.email}`}>{sub.email}</a>],
    ["Phone", sub.phone ? <a key="p" href={`tel:${sub.phone.replace(/[^\d+]/g, "")}`}>{sub.phone}</a> : "—"],
    ...(sub.company ? ([["Company", sub.company]] as [string, React.ReactNode][]) : []),
    ...(sub.form === "CONTACT" ? ([["Service", sub.service ?? "—"]] as [string, React.ReactNode][]) : []),
    ["Form", formLabel(sub.form)],
    ["Sent from", sub.pageUrl && /^https?:\/\//i.test(sub.pageUrl) ? <a key="u" href={sub.pageUrl} target="_blank" rel="noopener noreferrer">{sourceLabel(sub.source)} ↗</a> : sourceLabel(sub.source)],
    ["Received", sub.createdAt.toLocaleString()],
    ["Notification email", sub.emailSent ? "Sent to the team inbox" : sub.notes?.startsWith("Marked as spam automatically") ? "Not sent (flagged as spam by reCAPTCHA)" : <span key="m" className="adm-field-error">Not sent: follow up from here</span>],
  ];

  return (
    <>
      <p><Link href="/admin/submissions/">← Form Submissions</Link></p>
      <div className="adm-page-head">
        <h1 className="adm-h1">{sub.name || sub.email}</h1>
        <span className={`adm-badge adm-badge-sub-${sub.status.toLowerCase()}`}>{statusLabel(sub.status)}</span>
      </div>

      <div className="adm-post-form">
        <div className="adm-post-main">
          <section className="adm-box">
            <h2>Details</h2>
            <dl className="adm-dl">
              {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
          </section>

          {sub.form === "CONTACT" && (
            <section className="adm-box">
              <h2>Message</h2>
              {sub.message ? <p className="adm-pre">{sub.message}</p> : <p className="adm-muted">No message.</p>}
              <p><a className="adm-btn adm-btn-primary" href={`mailto:${sub.email}?subject=${encodeURIComponent("Re: your enquiry to SSA Soft")}`}>Reply by email</a></p>
            </section>
          )}

          <section className="adm-box">
            <h2>Activity</h2>
            <ul className="adm-timeline">
              {history.map((h) => {
                const change = h.changes as { status?: { from: SubmissionStatus; to: SubmissionStatus } } | null;
                return (
                  <li key={h.id}>
                    <strong>{ACTION_LABEL[h.action] ?? h.action}</strong>
                    {change?.status && <> : {statusLabel(change.status.from)} → {statusLabel(change.status.to)}</>}
                    <span className="adm-muted"> · {h.actor?.name ?? "System"} · {h.createdAt.toLocaleString()}</span>
                  </li>
                );
              })}
              <li>
                <strong>Submitted</strong>
                <span className="adm-muted"> · Visitor · {sub.createdAt.toLocaleString()}</span>
              </li>
            </ul>
          </section>
        </div>

        <aside className="adm-post-side">
          <FollowUpForm id={sub.id} status={sub.status} notes={sub.notes ?? ""} />

          {others.length > 0 && (
            <section className="adm-box">
              <h2>Other submissions from this email</h2>
              <ul className="adm-plain-list">
                {others.map((o) => (
                  <li key={o.id}>
                    <Link href={`/admin/submissions/${o.id}/`}>{formLabel(o.form)}{o.service ? `: ${o.service}` : ""}</Link>
                    <span className="adm-muted"> · {statusLabel(o.status)} · {o.createdAt.toLocaleDateString()}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="adm-box">
            <h2>Technical</h2>
            <p className="adm-muted adm-small">
              reCAPTCHA score: {sub.recaptchaScore !== null ? `${sub.recaptchaScore.toFixed(1)} (1.0 = very likely a person, 0.0 = very likely a bot)` : "not checked"}<br />
              IP: {sub.ip ?? "—"}<br />
              Browser: {sub.userAgent ?? "—"}
            </p>
          </section>

          <section className="adm-box">
            <h2>Delete</h2>
            <p className="adm-muted">Permanently removes this submission, e.g. spam or a data-deletion request.</p>
            <form action={deleteSubmission}>
              <input type="hidden" name="id" value={sub.id} />
              <ConfirmSubmit message="Permanently delete this submission? This cannot be undone.">Delete submission permanently</ConfirmSubmit>
            </form>
          </section>
        </aside>
      </div>
    </>
  );
}
