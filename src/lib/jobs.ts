// Shared job labels, types and URLs. Safe to import in client components.
// Database queries live in src/lib/jobs-data.ts (server only).
import type { ApplicationStatus, EmploymentType, JobStatus, WorkMode } from "@prisma/client";

export const EMPLOYMENT_TYPES: { value: EmploymentType; label: string }[] = [
  { value: "FULL_TIME", label: "Full Time" },
  { value: "PART_TIME", label: "Part Time" },
  { value: "INTERNSHIP", label: "Internship" },
];

export const WORK_MODES: { value: WorkMode; label: string }[] = [
  { value: "ONSITE", label: "On-site" },
  { value: "HYBRID", label: "Hybrid" },
  { value: "REMOTE", label: "Remote" },
];

export const JOB_STATUSES: { value: JobStatus; label: string }[] = [
  { value: "DRAFT", label: "Draft" },
  { value: "OPEN", label: "Open" },
  { value: "CLOSED", label: "Closed" },
];

/** Hiring pipeline, in order. */
export const APPLICATION_STATUSES: { value: ApplicationStatus; label: string }[] = [
  { value: "NEW", label: "New" },
  { value: "REVIEWING", label: "Reviewing" },
  { value: "SHORTLISTED", label: "Shortlisted" },
  { value: "INTERVIEW", label: "Interview" },
  { value: "HIRED", label: "Hired" },
  { value: "REJECTED", label: "Rejected" },
];

export const NOTICE_PERIODS = [
  { value: 0, label: "Immediately available" },
  { value: 15, label: "15 days" },
  { value: 30, label: "1 month" },
  { value: 60, label: "2 months" },
  { value: 90, label: "3 months or more" },
];

/** Currencies offered on the application form; the first is the default. */
export const SALARY_CURRENCIES = ["USD", "PKR", "EUR", "GBP", "AED"] as const;

export { MAX_RESUME_BYTES, RESUME_LIMIT_LABEL } from "@/lib/upload-limits";
export const RESUME_ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export const labelOf = <T extends string>(list: { value: T; label: string }[], value: T) =>
  list.find((x) => x.value === value)?.label ?? value;

export const noticeLabel = (days: number | null) =>
  days === null ? "—" : NOTICE_PERIODS.find((n) => n.value === days)?.label ?? `${days} days`;

export const jobPath = (slug: string) => `/careers/${slug}/`;

export type JobListing = {
  id: string;
  title: string;
  slug: string;
  location: string;
  employmentType: EmploymentType;
  workMode: WorkMode;
  postedAt: string | null; // ISO date
};
