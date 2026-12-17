"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { JSONContent } from "@tiptap/react";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { saveJob, trashJob, type JobInput } from "./actions";
import { EMPLOYMENT_TYPES, jobPath, WORK_MODES } from "@/lib/jobs";
import { slugify } from "@/lib/slug";

type Status = "DRAFT" | "OPEN" | "CLOSED";

export type JobFormValues = {
  id?: string;
  title: string;
  slug: string;
  location: string;
  employmentType: "FULL_TIME" | "PART_TIME" | "INTERNSHIP";
  workMode: "ONSITE" | "HYBRID" | "REMOTE";
  education: string;
  experienceYears: string; // text input; "" = not specified
  description: JSONContent | null;
  requirements: JSONContent | null;
  status: Status;
  closesAt: string | null; // ISO
  postedAt: string | null; // ISO, read-only
  seo: { title: string; description: string; noindex: boolean };
};

type Props = {
  initial: JobFormValues;
  applicationCount: number;
};

/** ISO -> value for <input type="date"> (local date). */
const toDateInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

export default function JobForm({ initial, applicationCount }: Props) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const descriptionRef = useRef<JSONContent | null>(initial.description);
  const requirementsRef = useRef<JSONContent | null>(initial.requirements);

  const set = <K extends keyof JobFormValues>(key: K, value: JobFormValues[K]) => setV((prev) => ({ ...prev, [key]: value }));

  const submit = (status: Status) => {
    setMessage(null);
    setErrors({});
    const payload: JobInput = {
      id: v.id,
      title: v.title,
      slug: v.slug,
      location: v.location,
      employmentType: v.employmentType,
      workMode: v.workMode,
      education: v.education,
      experienceYears: v.experienceYears.trim(),
      description: descriptionRef.current ?? { type: "doc", content: [] },
      requirements: requirementsRef.current ?? undefined,
      status,
      // The job stays open until the end of the chosen day (local time).
      closesAt: v.closesAt,
      seo: v.seo,
    };
    startTransition(async () => {
      const res = await saveJob(payload);
      if (!res.ok) {
        setErrors(res.fieldErrors ?? {});
        setMessage({ kind: "error", text: res.error });
        return;
      }
      setV((prev) => ({ ...prev, id: res.data.id, slug: res.data.slug, status }));
      setSlugTouched(true);
      setMessage({ kind: "ok", text: status === "OPEN" ? "Job is open and listed on the careers page." : status === "CLOSED" ? "Job closed." : "Draft saved." });
      if (!v.id) router.replace(`/admin/jobs/${res.data.id}/`);
      else router.refresh();
    });
  };

  // Moves the job to the Trash (it leaves the careers page); it can be restored or permanently deleted from there.
  const onTrash = () => {
    if (!v.id) return;
    startTransition(async () => {
      const res = await trashJob(v.id!);
      if (!res.ok) return setMessage({ kind: "error", text: res.error });
      router.replace("/admin/jobs/");
    });
  };

  const err = (key: string) => errors[key] && <p className="adm-field-error">{errors[key]}</p>;

  return (
    <form className="adm-post-form" onSubmit={(e) => e.preventDefault() /* only the buttons save */}>
      <div className="adm-post-main">
        <label className="adm-sr" htmlFor="job-title">Job title</label>
        <input id="job-title" className={`adm-title-input${errors.title ? " is-invalid" : ""}`} placeholder="Job title, e.g. Senior React Developer"
          value={v.title} maxLength={255} required
          onChange={(e) => {
            const title = e.target.value;
            setV((prev) => ({ ...prev, title, slug: slugTouched ? prev.slug : slugify(title) }));
          }} />
        {err("title")}

        <div className="adm-permalink">
          <span>Job URL:</span>
          <code>/careers/</code>
          <input aria-label="Slug" value={v.slug} maxLength={200}
            onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }}
            onBlur={() => set("slug", slugify(v.slug || v.title))} />
          <code>/</code>
        </div>

        <section className="adm-box">
          <h2>Job details</h2>
          <div className="adm-grid-2">
            <label>Location
              <input value={v.location} maxLength={255} placeholder="City, Country — or Remote" onChange={(e) => set("location", e.target.value)}
                className={errors.location ? "is-invalid" : ""} />
              {err("location")}
            </label>
            <label>Employment type
              <select value={v.employmentType} onChange={(e) => set("employmentType", e.target.value as JobFormValues["employmentType"])}>
                {EMPLOYMENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </label>
            <label>Work mode
              <select value={v.workMode} onChange={(e) => set("workMode", e.target.value as JobFormValues["workMode"])}>
                {WORK_MODES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </label>
            <label>Minimum experience (years)
              <input type="number" min={0} max={60} step={0.5} value={v.experienceYears} placeholder="e.g. 3"
                onChange={(e) => set("experienceYears", e.target.value)} className={errors.experienceYears ? "is-invalid" : ""} />
              {err("experienceYears")}
            </label>
            <label>Education
              <input value={v.education} maxLength={500} placeholder="e.g. BS Computer Science or equivalent" onChange={(e) => set("education", e.target.value)} />
            </label>
          </div>
        </section>

        <h2 className="adm-section-label">Job description</h2>
        <RichTextEditor initialContent={initial.description} invalid={Boolean(errors.description)} label="Job description" minHeight={260}
          placeholder="About the role, responsibilities, what a typical day looks like…"
          onChange={(json) => { descriptionRef.current = json; }} />
        {err("description")}

        <h2 className="adm-section-label">Requirements <small>(optional)</small></h2>
        <RichTextEditor initialContent={initial.requirements} label="Requirements" minHeight={180}
          placeholder="Skills, qualifications and nice-to-haves. Use a bulleted list."
          onChange={(json) => { requirementsRef.current = json; }} />

        <section className="adm-box">
          <h2>SEO</h2>
          <label>Meta title
            <input value={v.seo.title} maxLength={255} placeholder={v.title} onChange={(e) => set("seo", { ...v.seo, title: e.target.value })} />
          </label>
          <label>Meta description
            <textarea rows={2} maxLength={500} value={v.seo.description} onChange={(e) => set("seo", { ...v.seo, description: e.target.value })} />
            <small>{v.seo.description.length}/160 recommended. Leave empty to use the start of the description.</small>
          </label>
          <label className="adm-check">
            <input type="checkbox" checked={v.seo.noindex} onChange={(e) => set("seo", { ...v.seo, noindex: e.target.checked })} />
            Hide from search engines (noindex)
          </label>
        </section>
      </div>

      <aside className="adm-post-side">
        <section className="adm-box">
          <h2>Publish</h2>
          <label>Status
            <select value={v.status} onChange={(e) => set("status", e.target.value as Status)}>
              <option value="DRAFT">Draft (not visible)</option>
              <option value="OPEN">Open (accepting applications)</option>
              <option value="CLOSED">Closed</option>
            </select>
          </label>
          <label>Last day to apply <small>(optional)</small>
            <input type="date" value={toDateInput(v.closesAt)} className={errors.closesAt ? "is-invalid" : ""}
              onChange={(e) => {
                const val = e.target.value;
                // End of the selected day in the admin's time zone.
                set("closesAt", val ? new Date(`${val}T23:59:59`).toISOString() : null);
              }} />
            <small className="adm-muted">
              {v.closesAt
                ? "Candidates can apply until the end of this day. After that the job is removed from the careers page and stops accepting applications."
                : "Leave empty to keep the job open until you close it."}
            </small>
            {err("closesAt")}
          </label>
          {/* Fixed locale so server and browser agree; the browser's time zone may still change the day. */}
          {initial.postedAt && (
            <p className="adm-muted" suppressHydrationWarning>
              Posted {new Date(initial.postedAt).toLocaleDateString("en-GB", { dateStyle: "medium" })}
            </p>
          )}
          <div className="adm-publish-actions">
            {/* Save applies whichever status is selected above (e.g. pick Closed, then Save). */}
            <button type="button" className={`adm-btn${initial.status === "OPEN" ? " adm-btn-primary" : ""}`} disabled={pending} onClick={() => submit(v.status)}>
              {pending ? "Saving…" : v.status === "DRAFT" ? "Save draft" : "Save"}
            </button>
            {initial.status !== "OPEN" && (
              <button type="button" className="adm-btn adm-btn-primary" disabled={pending} onClick={() => submit("OPEN")}>
                {initial.status === "CLOSED" ? "Reopen job" : "Publish job"}
              </button>
            )}
          </div>
          {message && <p className={message.kind === "ok" ? "adm-ok" : "adm-field-error"} role="status">{message.text}</p>}
          {v.id && initial.status !== "DRAFT" && (
            <p><a href={jobPath(v.slug)} target="_blank" rel="noopener">View on careers page ↗</a></p>
          )}
          {v.id && (
            <button type="button" className="adm-link-danger" disabled={pending} onClick={onTrash}>Move to Trash</button>
          )}
        </section>

        {v.id && (
          <section className="adm-box">
            <h2>Applications</h2>
            <p><strong>{applicationCount}</strong> received</p>
            <Link className="adm-btn" href={`/admin/applications/?job=${v.id}`}>View applications</Link>
          </section>
        )}
      </aside>
    </form>
  );
}
