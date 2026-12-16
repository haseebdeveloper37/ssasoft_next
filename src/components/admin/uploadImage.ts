export type UploadedMedia = { id: string; url: string; width: number | null; height: number | null; alt: string | null };

import { IMAGE_LIMIT_LABEL, MAX_IMAGE_BYTES } from "@/lib/upload-limits";

/** Uploads an image to /api/admin/media (stored in <project>/uploads/YYYY/MM/). */
export async function uploadImage(file: File, alt = ""): Promise<UploadedMedia> {
  if (file.size > MAX_IMAGE_BYTES) throw new Error(`Images must be ${IMAGE_LIMIT_LABEL} or smaller.`);
  const body = new FormData();
  body.append("file", file);
  if (alt) body.append("alt", alt);
  const res = await fetch("/api/admin/media/", { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || "Upload failed.");
  return json as UploadedMedia;
}
