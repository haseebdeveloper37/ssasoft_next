"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { ForbiddenError, requireUser } from "@/lib/authz";
import { authorForUser } from "@/lib/authors";

export type ProfileState = { ok?: string; error?: string; fieldErrors?: Record<string, string> };

const optionalText = (max: number) =>
  z.string().trim().max(max, `Keep this under ${max.toLocaleString("en-US")} characters.`).transform((v) => v || null);

const isLinkedIn = (v: string) => {
  try {
    const u = new URL(v);
    return u.protocol === "https:" && /(^|\.)linkedin\.com$/i.test(u.hostname);
  } catch {
    return false;
  }
};

const TEXT_FIELDS = ["jobTitle", "bio", "about", "highlights", "expertise", "qualifications", "education", "linkedinUrl"] as const;

const schema = z.object({
  userId: z.string().cuid(),
  jobTitle: z.string().trim().max(150, "Keep the designation under 150 characters.").transform((v) => v || null),
  bio: z.string().trim().max(1000, "Keep the bio under 1,000 characters.").transform((v) => v || null),
  about: optionalText(5000),
  highlights: optionalText(500),
  expertise: optionalText(2000),
  qualifications: optionalText(2000),
  education: optionalText(300),
  linkedinUrl: optionalText(300).refine((v) => !v || isLinkedIn(v), "Enter a full LinkedIn address, e.g. https://www.linkedin.com/in/your-name/"),
  avatarId: z.string().trim().transform((v) => v || null).pipe(z.string().cuid().nullable()),
});

/**
 * Saves a user's public profile, shown in post bylines ("Written by", "Reviewed by") and on their
 * author page (/author/<slug>/). Users edit their own; administrators can edit anyone's.
 */
export async function savePublicProfile(_prev: ProfileState, form: FormData): Promise<ProfileState> {
  try {
    const me = await requireUser();
    const parsed = schema.safeParse({
      userId: form.get("userId"),
      ...Object.fromEntries(TEXT_FIELDS.map((f) => [f, form.get(f) ?? ""])),
      avatarId: form.get("avatarId") ?? "",
    });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
      return { error: "Please fix the highlighted fields.", fieldErrors };
    }
    const { userId, ...d } = parsed.data;
    if (userId !== me.id && me.role !== "ADMIN") throw new ForbiddenError();

    const author = await db.$transaction(async (tx) => {
      const user = await tx.user.findUnique({ where: { id: userId }, select: { id: true, name: true, email: true } });
      if (!user) throw new ForbiddenError("This user no longer exists.");
      if (d.avatarId && !(await tx.media.findUnique({ where: { id: d.avatarId }, select: { id: true } }))) {
        throw new ForbiddenError("The photo no longer exists. Please upload it again.");
      }
      const profile = await authorForUser(tx, user);
      const updated = await tx.author.update({
        where: { id: profile.id },
        data: { ...d, name: user.name },
      });
      await tx.auditLog.create({
        data: { actorId: me.id, action: "user.profile", entityType: "User", entityId: user.id, changes: { jobTitle: d.jobTitle, photo: Boolean(d.avatarId) } },
      });
      return updated;
    });

    revalidatePath("/blog/", "layout"); // bylines on posts
    revalidatePath("/author/", "layout");
    revalidatePath(`/admin/users/${userId}/`);
    revalidatePath("/admin/account/");
    return { ok: `Public profile saved for ${author.name}.` };
  } catch (err) {
    if (err instanceof ForbiddenError) return { error: err.message };
    console.error("[admin/profile]", err);
    return { error: "Something went wrong while saving. Please try again." };
  }
}
