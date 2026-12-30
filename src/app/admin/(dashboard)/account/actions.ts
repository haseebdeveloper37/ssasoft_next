"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { z } from "zod";
import { db } from "@/lib/db";
import { signIn } from "@/auth";
import { ForbiddenError, requireUser } from "@/lib/authz";
import { hashPassword, passwordSchema, verifyPassword } from "@/lib/passwords";
import { isRateLimited } from "@/lib/rate-limit";

export type AccountState = { ok?: string; error?: string; fieldErrors?: Record<string, string> };

const nameSchema = z.string().trim().min(1, "Name is required.").max(191, "Name is too long.");

export async function updateMyName(_prev: AccountState, form: FormData): Promise<AccountState> {
  try {
    const me = await requireUser();
    const name = nameSchema.safeParse(form.get("name"));
    if (!name.success) return { fieldErrors: { name: name.error.issues[0]!.message } };
    const current = await db.user.findUniqueOrThrow({ where: { id: me.id }, select: { name: true } });
    if (current.name === name.data) return { ok: "No changes to save." };
    await db.$transaction([
      db.user.update({ where: { id: me.id }, data: { name: name.data } }),
      db.author.updateMany({ where: { userId: me.id }, data: { name: name.data } }), // public byline and author page
      db.auditLog.create({
        data: { actorId: me.id, action: "user.update", entityType: "User", entityId: me.id, changes: { name: { from: current.name, to: name.data } } },
      }),
    ]);
    revalidatePath("/admin/", "layout");
    revalidatePath("/blog/", "layout");
    revalidatePath("/author/", "layout");
    return { ok: "Name saved." };
  } catch (err) {
    if (err instanceof ForbiddenError) return { error: err.message };
    console.error("[admin/account]", err);
    return { error: "Something went wrong. Please try again." };
  }
}

export async function changeMyPassword(_prev: AccountState, form: FormData): Promise<AccountState> {
  try {
    const me = await requireUser();
    if (isRateLimited(`change-password:${me.id}`, 5, 15 * 60_000)) return { error: "Too many attempts. Please wait 15 minutes." };

    const currentPassword = String(form.get("current") ?? "");
    const next = passwordSchema.safeParse(form.get("password"));
    if (!next.success) return { fieldErrors: { password: next.error.issues[0]!.message } };
    if (next.data !== form.get("confirm")) return { fieldErrors: { confirm: "The two new passwords don't match." } };
    if (next.data === currentPassword) return { fieldErrors: { password: "Choose a password different from your current one." } };

    const user = await db.user.findUniqueOrThrow({ where: { id: me.id }, select: { passwordHash: true, email: true } });
    if (!(await verifyPassword(currentPassword, user.passwordHash))) return { fieldErrors: { current: "Your current password is incorrect." } };

    const passwordHash = await hashPassword(next.data);
    const h = await headers();
    await db.$transaction([
      db.user.update({
        where: { id: me.id },
        // Bumping sessionVersion ends every other session (other browsers, a lost laptop…).
        data: { passwordHash, passwordChangedAt: new Date(), sessionVersion: { increment: 1 } },
      }),
      db.userToken.deleteMany({ where: { userId: me.id, usedAt: null } }),
      db.auditLog.create({
        data: { actorId: me.id, action: "user.password_change", entityType: "User", entityId: me.id, userAgent: h.get("user-agent")?.slice(0, 512) },
      }),
    ]);

    // …and this browser gets a fresh session cookie with the new sessionVersion, so the user stays signed in.
    await signIn("credentials", { email: user.email, password: next.data, redirect: false });
    revalidatePath("/admin/account/");
    return { ok: "Password changed. You're still signed in here; all other devices were signed out." };
  } catch (err) {
    if (err instanceof ForbiddenError) return { error: err.message };
    console.error("[admin/account]", err);
    return { error: "Something went wrong. Please try again." };
  }
}
