import { NextResponse } from "next/server";
import { ForbiddenError, MEDIA_ROLES, requireUser } from "@/lib/authz";
import { saveImageUpload, UploadError } from "@/lib/uploads";
import { db } from "@/lib/db";

// POST multipart/form-data { file, alt? } -> { id, url, width, height, alt }
// Used by the featured-image field and the editor's "insert image" button.
export async function POST(req: Request) {
  try {
    const user = await requireUser(MEDIA_ROLES);
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw new UploadError("No file was sent.");
    const alt = typeof form.get("alt") === "string" ? (form.get("alt") as string) : undefined;

    const media = await saveImageUpload(file, { uploadedById: user.id, alt });
    await db.auditLog.create({
      data: { actorId: user.id, action: "media.upload", entityType: "Media", entityId: media.id },
    });
    return NextResponse.json(media, { status: 201 });
  } catch (err) {
    if (err instanceof ForbiddenError) return NextResponse.json({ error: err.message }, { status: 403 });
    if (err instanceof UploadError) return NextResponse.json({ error: err.message }, { status: err.status });
    console.error("[media upload]", err);
    return NextResponse.json({ error: "Upload failed. Please try again." }, { status: 500 });
  }
}
