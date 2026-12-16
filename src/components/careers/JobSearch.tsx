"use client";

import Link from "next/link";
import { useState } from "react";
import type { EmploymentType, WorkMode } from "@prisma/client";
import { EMPLOYMENT_TYPES, jobPath, labelOf, WORK_MODES, type JobListing } from "@/lib/jobs";

export default function JobSearch({ jobs }: { jobs: JobListing[] }) {
  const [draft, setDraft] = useState("");
  const [keyword, setKeyword] = useState("");
  const [types, setTypes] = useState<EmploymentType[]>(EMPLOYMENT_TYPES.map((t) => t.value));
  const [modes, setModes] = useState<WorkMode[]>(WORK_MODES.map((m) => m.value));

  const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((t) => t !== value) : [...list, value]);

  const query = keyword.trim().toLowerCase();
  const results = jobs.filter(
    (job) =>
      types.includes(job.employmentType) &&
      modes.includes(job.workMode) &&
      (!query || job.title.toLowerCase().includes(query)),
  );

  return (
    <section className="careers-jobs" aria-labelledby="careers-jobs-heading">
      <div className="careers-container">
        <h2 id="careers-jobs-heading" className="hv2-sr-only">
          Open positions
        </h2>
        <form
          className="careers-search"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setKeyword(draft);
          }}
        >
          <div className="careers-search-bar">
            <label htmlFor="careers-keywords" className="hv2-sr-only">
              Job title
            </label>
            <input
              id="careers-keywords"
              type="search"
              placeholder="Job Title"
              minLength={2}
              maxLength={50}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit">Search Jobs</button>
          </div>
          <div className="careers-filters">
            <fieldset className="careers-types">
              <legend className="hv2-sr-only">Job type</legend>
              {EMPLOYMENT_TYPES.map((t) => (
                <label key={t.value}>
                  <input type="checkbox" checked={types.includes(t.value)} onChange={() => setTypes((prev) => toggle(prev, t.value))} />
                  {t.label}
                </label>
              ))}
            </fieldset>
            <fieldset className="careers-types">
              <legend className="hv2-sr-only">Work mode</legend>
              {WORK_MODES.map((m) => (
                <label key={m.value}>
                  <input type="checkbox" checked={modes.includes(m.value)} onChange={() => setModes((prev) => toggle(prev, m.value))} />
                  {m.label}
                </label>
              ))}
            </fieldset>
          </div>
        </form>

        <ul className="careers-results" aria-live="polite">
          {results.length === 0 ? (
            <li className="careers-empty">Sorry, no jobs match your search criteria at the moment.</li>
          ) : (
            results.map((job) => (
              <li key={job.id} className="careers-job">
                <Link href={jobPath(job.slug)}>
                  <strong>{job.title}</strong>
                </Link>
                <span className="careers-job-location">{job.location}</span>
                <span className={`careers-job-type type-${job.employmentType.toLowerCase()}`}>
                  {labelOf(EMPLOYMENT_TYPES, job.employmentType)} · {labelOf(WORK_MODES, job.workMode)}
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
    </section>
  );
}
