import { ForbiddenError, HR_ROLES, requireUser } from "@/lib/authz";
import { db } from "@/lib/db";
import { readResume } from "@/lib/resumes";

export const dynamic = "force-dynamic";

// Streams a candidate's resume from private storage, to signed-in HR/Admin users only.
// Every download is written to the audit log (shown in the application's Activity).
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  let user;
  try {
    user = await requireUser(HR_ROLES);
  } catch (err) {
    return new Response(err instanceof ForbiddenError ? err.message : "Forbidden", { status: 403 });
  }
  const { id } = await params;
  const app = await db.application.findUnique({ where: { id }, select: { resumeKey: true, resumeFileName: true, resumeMimeType: true } });
  if (!app) return new Response("Not found", { status: 404 });

  let file: Buffer;
  try {
    file = await readResume(app.resumeKey);
  } catch {
    return new Response("The resume file is missing from storage.", { status: 404 });
  }
  await db.auditLog.create({ data: { actorId: user.id, action: "application.resume_download", entityType: "Application", entityId: id } });

  const ascii = app.resumeFileName.replace(/[^\x20-\x7e]/g, "_");
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": app.resumeMimeType,
      "Content-Length": String(file.length),
      "Content-Disposition": `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(app.resumeFileName)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
