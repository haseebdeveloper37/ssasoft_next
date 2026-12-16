import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import sharp from "sharp";
import { db } from "@/lib/db";
import { slugify } from "@/lib/slug";

/**
 * Where uploaded media is stored on disk: <project root>/uploads/YYYY/MM/<name>-<random>.<ext>
 *
 * Deliberately NOT inside /public: in production Next.js only serves files that existed in
 * /public at build time, so files uploaded later would 404. They are served by
 * src/app/uploads/[...path]/route.ts at the same URL shape: /uploads/YYYY/MM/<file>.
 *
 * Override the folder with UPLOAD_DIR (absolute path), e.g. a persistent disk on the live server.
 * Back this folder up together with the database.
 */
export const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads"));
export const UPLOAD_URL_PREFIX = "/uploads/";
import { IMAGE_LIMIT_LABEL, MAX_IMAGE_BYTES } from "@/lib/upload-limits";
export { MAX_IMAGE_BYTES };

const ALLOWED_FORMATS: Record<string, { ext: string; mime: string }> = {
  jpeg: { ext: "jpg", mime: "image/jpeg" },
  png: { ext: "png", mime: "image/png" },
  webp: { ext: "webp", mime: "image/webp" },
  gif: { ext: "gif", mime: "image/gif" },
  avif: { ext: "avif", mime: "image/avif" },
};

export class UploadError extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

/** Validates an uploaded image, writes it under UPLOAD_DIR and creates its Media row. */
export async function saveImageUpload(file: File, opts: { uploadedById: string; alt?: string }) {
  if (file.size === 0) throw new UploadError("The file is empty.");
  if (file.size > MAX_IMAGE_BYTES) throw new UploadError(`Images must be ${IMAGE_LIMIT_LABEL} or smaller.`, 413);

  let buffer: Buffer = Buffer.from(await file.arrayBuffer());

  // Decide the type from the file's actual bytes, not its name or the browser's MIME type.
  // SVG is intentionally not allowed (it can carry scripts).
  let meta: Awaited<ReturnType<ReturnType<typeof sharp>["metadata"]>>;
  try {
    meta = await sharp(buffer).metadata();
  } catch {
    throw new UploadError("That file isn't a supported image.", 415);
  }
  // sharp reports AVIF as "heif" with AV1 compression; other HEIF (iPhone HEIC) isn't web-safe.
  const detected = meta.format === "heif" ? (meta.compression === "av1" ? "avif" : "heic") : meta.format;
  const format = detected ? ALLOWED_FORMATS[detected] : undefined;
  if (!format) throw new UploadError("Use a JPG, PNG, WebP, GIF or AVIF image.", 415);

  let width = meta.width ?? null;
  let height = meta.height ?? null;

  // Phone photos carry EXIF data (often GPS location). Re-encode JPEGs to strip it,
  // applying the EXIF orientation first so the image isn't sideways.
  if (meta.format === "jpeg") {
    const out = await sharp(buffer).rotate().jpeg({ quality: 90, mozjpeg: true }).toBuffer({ resolveWithObject: true });
    buffer = out.data;
    width = out.info.width;
    height = out.info.height;
  }

  const now = new Date();
  const dir = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const base = slugify(file.name.replace(/\.[^.]*$/, "")).slice(0, 60) || "image";
  const storageKey = `${dir}/${base}-${randomBytes(4).toString("hex")}.${format.ext}`;

  const target = path.join(UPLOAD_DIR, storageKey);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, buffer, { flag: "wx" }); // wx: never overwrite an existing file

  return db.media.create({
    data: {
      storageKey,
      url: UPLOAD_URL_PREFIX + storageKey,
      filename: file.name.slice(0, 255),
      mimeType: format.mime,
      width,
      height,
      size: buffer.length,
      alt: opts.alt?.trim().slice(0, 500) || null,
      uploadedById: opts.uploadedById,
    },
    select: { id: true, url: true, width: true, height: true, alt: true },
  });
}
