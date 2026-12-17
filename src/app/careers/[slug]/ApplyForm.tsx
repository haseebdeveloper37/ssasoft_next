"use client";

import { useRef, useState } from "react";
import { MAX_RESUME_BYTES, NOTICE_PERIODS, RESUME_ACCEPT, RESUME_LIMIT_LABEL, SALARY_CURRENCIES } from "@/lib/jobs";
import { getRecaptchaToken, preloadRecaptcha } from "@/lib/forms/recaptcha";
import RecaptchaNotice from "@/components/forms/RecaptchaNotice";

type Result = { ok: boolean; message: string; fieldErrors?: Record<string, string> };

export default function ApplyForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [result, setResult] = useState<Result | null>(null);
  const [fileName, setFileName] = useState("");

  const errors = result?.fieldErrors ?? {};
  const err = (k: string) => errors[k] && <span className="job-field-error" id={`${k}-error`}>{errors[k]}</span>;
  const invalid = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get("resume");
    if (file instanceof File && file.size > MAX_RESUME_BYTES) {
      setStatus("error");
      setResult({ ok: false, message: `Your resume must be ${RESUME_LIMIT_LABEL} or smaller.`, fieldErrors: { resume: `Max ${RESUME_LIMIT_LABEL}.` } });
      return;
    }
    data.set("jobId", jobId);
    setStatus("sending");
    setResult(null);
    try {
      data.set("recaptchaToken", await getRecaptchaToken("apply"));
      const res = await fetch("/api/careers/apply/", { method: "POST", body: data });
      const json = (await res.json().catch(() => null)) as Result | null;
      const r = json ?? { ok: false, message: "Something went wrong. Please try again." };
      setResult(r);
      setStatus(r.ok ? "done" : "error");
      if (r.ok) form.reset();
    } catch {
      setStatus("error");
      setResult({ ok: false, message: "We couldn't reach the server. Check your connection and try again." });
    }
  }

  if (status === "done") {
    return (
      <div className="job-apply-done" role="status">
        <h3>Thank you for applying!</h3>
        <p>{result?.message}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className="job-form" onSubmit={onSubmit} onFocus={preloadRecaptcha} noValidate={false}>
      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div className="job-hp" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="job-form-grid">
        <label>Full name *
          <input name="name" required maxLength={191} autoComplete="name" {...invalid("name")} />
          {err("name")}
        </label>
        <label>Email *
          <input name="email" type="email" required maxLength={254} autoComplete="email" {...invalid("email")} />
          {err("email")}
        </label>
        <label>Phone *
          <input name="phone" type="tel" required maxLength={50} autoComplete="tel" {...invalid("phone")} />
          {err("phone")}
        </label>
        <label>Total experience (years) *
          <input name="totalExperience" type="number" required min={0} max={60} step={0.5} placeholder="e.g. 3.5" {...invalid("totalExperience")} />
          {err("totalExperience")}
        </label>
        <label>Notice period *
          <select name="noticePeriodDays" required defaultValue="" {...invalid("noticePeriodDays")}>
            <option value="" disabled>Select…</option>
            {NOTICE_PERIODS.map((n) => <option key={n.value} value={n.value}>{n.label}</option>)}
          </select>
          {err("noticePeriodDays")}
        </label>
        <div className="job-salary">
          <label>Expected monthly salary
            <input name="expectedSalary" type="number" min={0} step={1} inputMode="numeric" placeholder="Optional" {...invalid("expectedSalary")} />
          </label>
          <label className="job-currency">Currency
            <select name="salaryCurrency" defaultValue={SALARY_CURRENCIES[0]}>
              {SALARY_CURRENCIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          {err("expectedSalary")}
        </div>
      </div>

      <label className="job-file">Resume / CV * <small>PDF, DOC or DOCX · max {RESUME_LIMIT_LABEL}</small>
        <span className={`job-file-drop${errors.resume ? " is-invalid" : ""}`}>
          <input name="resume" type="file" required accept={RESUME_ACCEPT} onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} {...invalid("resume")} />
          <span>{fileName || "Choose a file or drag it here"}</span>
        </span>
        {err("resume")}
      </label>

      <label>Cover letter <small>(optional)</small>
        <textarea name="coverLetter" rows={5} maxLength={5000} placeholder={`Why are you a great fit for the ${jobTitle} role?`} />
      </label>

      <label className="job-consent">
        <input name="consent" type="checkbox" required value="yes" {...invalid("consent")} />
        <span>I agree that SSA Soft may store and process my application data for recruitment purposes. *</span>
      </label>
      {err("consent")}

      {result && !result.ok && <p className="job-form-error" role="alert">{result.message}</p>}
      <button className="job-submit" disabled={status === "sending"}>{status === "sending" ? "Submitting…" : "Submit application"}</button>
      <RecaptchaNotice />
    </form>
  );
}
