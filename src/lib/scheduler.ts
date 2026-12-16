import "server-only";
import { db } from "@/lib/db";

/**
 * Publishes scheduled posts whose time has come. publishedAt = the scheduled time.
 * Called when the admin posts list loads. For posts to go live with nobody logged in,
 * also call this from a cron job (e.g. a protected route hit every 5 minutes) once the public blog exists.
 */
export async function publishDuePosts(): Promise<number> {
  const due = await db.post.findMany({
    where: { status: "SCHEDULED", scheduledAt: { lte: new Date() } },
    select: { id: true, scheduledAt: true, publishedAt: true },
  });
  for (const p of due) {
    await db.$transaction([
      db.post.update({ where: { id: p.id }, data: { status: "PUBLISHED", publishedAt: p.publishedAt ?? p.scheduledAt } }),
      db.auditLog.create({
        data: { action: "post.publish", entityType: "Post", entityId: p.id, changes: { status: { from: "SCHEDULED", to: "PUBLISHED" } } },
      }),
    ]);
  }
  return due.length;
}
