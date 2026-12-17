"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { ForbiddenError, requireUser } from "@/lib/authz";
import { authorForUser } from "@/lib/authors";

export type ProfileState = { ok?: string; error?: string; fieldErrors?: Record<string, string> };

const schema = z.object({
  userId: z.string().cuid(),
  jobTitle: z.string().trim().max(150, "Keep the designation under 150 characters.").transform((v) => v || null),
  bio: z.string().trim().max(1000, "Keep the bio under 1,000 characters.").transform((v) => v || null),
  avatarId: z.string().trim().transform((v) => v || null).pipe(z.string().cuid().nullable()),
});

/**
 * Saves a user's public profile: designation, bio and photo, shown in post bylines ("Written by",
 * "Reviewed by"). Users edit their own; administrators can edit anyone's.
 */
export async function savePublicProfile(_prev: ProfileState, form: FormData): Promise<ProfileState> {
  try {
    const me = await requireUser();
    const parsed = schema.safeParse({
      userId: form.get("userId"),
      jobTitle: form.get("jobTitle") ?? "",
      bio: form.get("bio") ?? "",
      avatarId: form.get("avatarId") ?? "",
    });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
      return { error: "Please fix the highlighted fields.", fieldErrors };
    }
    const d = parsed.data;
    if (d.userId !== me.id && me.role !== "ADMIN") throw new ForbiddenError();

    const author = await db.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: d.userId }, select: { id: true, name: true, email: true } });
      if (!user) throw new ForbiddenError("This user no longer exists.");
      if (d.avatarId && !(await tx.media.findUnique({ where: { id: d.avatarId }, select: { id: true } }))) {
        throw new ForbiddenError("The photo no longer exists. Please upload it again.");
      }
      const profile = await authorForUser(tx, user);
      const updated = await tx.author.update({
        where: { id: profile.id },
        data: { jobTitle: d.jobTitle, bio: d.bio, avatarId: d.avatarId },
      });
      await tx.auditLog.create({
        data: { actorId: me.id, action: "user.profile", entityType: "User", entityId: user.id, changes: { jobTitle: d.jobTitle, photo: Boolean(d.avatarId) } },
      });
      return updated;
    });

    revalidatePath("/blog/", "layout"); // bylines on posts
    revalidatePath(`/admin/users/${d.userId}/`);
    revalidatePath("/admin/account/");
    return { ok: `Public profile saved for ${author.name}.` };
  } catch (err) {
    if (err instanceof ForbiddenError) return { error: err.message };
    console.error("[admin/profile]", err);
    return { error: "Something went wrong while saving. Please try again." };
  }
}
