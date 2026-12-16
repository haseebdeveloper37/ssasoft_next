// Upload size limits, shared by the browser checks, the server checks and the help text.
// Change a limit here and every message follows. (A proxy in front of the app, e.g. Nginx's
// client_max_body_size, must allow at least this much plus a little for the rest of the form.)

const MB = 1024 * 1024;

/** Blog images: featured images and images inserted into post content. */
export const MAX_IMAGE_BYTES = 1 * MB;
/** Candidate resumes (PDF, DOC, DOCX). */
export const MAX_RESUME_BYTES = 1 * MB;

/** "1 MB", "2.5 MB"… for help text and error messages. */
export const formatLimit = (bytes: number) => `${Number((bytes / MB).toFixed(1))} MB`;

export const IMAGE_LIMIT_LABEL = formatLimit(MAX_IMAGE_BYTES);
export const RESUME_LIMIT_LABEL = formatLimit(MAX_RESUME_BYTES);
