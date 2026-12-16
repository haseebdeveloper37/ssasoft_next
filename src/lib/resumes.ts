import "server-only";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { MAX_RESUME_BYTES, RESUME_LIMIT_LABEL } from "@/lib/upload-limits";

/**
 * PRIVATE storage for candidate resumes: <project root>/storage/resumes/YYYY/MM/<random>.<ext>
 *
 * Nothing here is reachable by URL. Files are only read by the admin download route
 * (src/app/api/admin/applications/[id]/resume/route.ts) after a role check, and every download
 * is written to the audit log. Never point this at /public or /uploads.
 * Override with RESUME_DIR (absolute path) on the live server, and back it up with the database.
 */
export const RESUME_DIR = path.resolve(process.env.RESUME_DIR || path.join(process.cwd(), "storage", "resumes"));

const TYPES = {
  pdf: { ext: "pdf", mime: "application/pdf" },
  doc: { ext: "doc", mime: "application/msword" },
  docx: { ext: "docx", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
} as const;

export class ResumeError extends Error {}

/** Identifies the file from its bytes (the name and browser MIME type can't be trusted). */
function detect(buf: Buffer): keyof typeof TYPES | null {
  if (buf.subarray(0, 5).toString("latin1") === "%PDF-") return "pdf";
  if (buf.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]))) return "doc";
  // DOCX is a ZIP whose entries include word/document.xml.
  if (buf.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04])) && buf.includes(Buffer.from("word/"))) return "docx";
  return null;
}

export async function saveResume(file: File) {
  if (file.size === 0) throw new ResumeError("The resume file is empty.");
  if (file.size > MAX_RESUME_BYTES) throw new ResumeError(`Your resume must be ${RESUME_LIMIT_LABEL} or smaller.`);
  const buf = Buffer.from(await file.arrayBuffer());
  const kind = detect(buf);
  if (!kind) throw new ResumeError("Please upload your resume as a PDF, DOC or DOCX file.");

  const now = new Date();
  const key = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomBytes(16).toString("hex")}.${TYPES[kind].ext}`;
  const target = resolveKey(key);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, buf, { flag: "wx" });

  const originalName = path.basename(file.name).replace(/[\r\n"\\]/g, "").slice(0, 200) || `resume.${TYPES[kind].ext}`;
  return { resumeKey: key, resumeFileName: originalName, resumeSize: buf.length, resumeMimeType: TYPES[kind].mime };
}

/** Maps a stored key to its absolute path, refusing anything that escapes RESUME_DIR. */
export function resolveKey(key: string) {
  if (!/^\d{4}\/\d{2}\/[a-f0-9]{32}\.(pdf|docx?)$/.test(key)) throw new ResumeError("Invalid resume key.");
  const full = path.join(RESUME_DIR, key);
  if (!full.startsWith(RESUME_DIR + path.sep)) throw new ResumeError("Invalid resume key.");
  return full;
}

export const readResume = (key: string) => readFile(resolveKey(key));

export async function deleteResume(key: string) {
  try {
    await rm(resolveKey(key), { force: true });
  } catch (err) {
    console.error("[resumes] delete failed", err);
  }
}
