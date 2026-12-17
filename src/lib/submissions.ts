import type { FormType, SubmissionStatus } from "@prisma/client";

/** Dashboard labels for form submissions (safe to import from client components). */
export const SUBMISSION_STATUSES: { value: SubmissionStatus; label: string }[] = [
  { value: "NEW", label: "New" },
  { value: "CONTACTED", label: "Contacted" },
  { value: "CLOSED", label: "Closed" },
  { value: "SPAM", label: "Spam" },
];

export const FORM_TYPES: { value: FormType; label: string }[] = [
  { value: "CONTACT", label: "Enquiry" },
  { value: "NEWSLETTER", label: "Newsletter" },
];

/** Where on the site a form was sent from (FormSubmission.source). Unknown values show as-is. */
export const SOURCE_LABEL: Record<string, string> = {
  "home-hero": "Home page (hero)",
  "home-v1-contact": "Home page (contact section)",
  "contact-page": "Contact page",
  "case-studies": "Case studies",
  blog: "Blog",
};

export const sourceLabel = (source: string) => SOURCE_LABEL[source] ?? source;
export const statusLabel = (s: SubmissionStatus) => SUBMISSION_STATUSES.find((x) => x.value === s)?.label ?? s;
export const formLabel = (f: FormType) => FORM_TYPES.find((x) => x.value === f)?.label ?? f;
