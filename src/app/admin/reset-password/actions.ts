"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { findUsableToken, hashPassword, passwordSchema } from "@/lib/passwords";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

export type ResetState = { error?: string; fieldError?: string };

export async function resetPassword(_prev: ResetState, form: FormData): Promise<ResetState> {
  const h = await headers();
  const ip = clientIp(h);
  if (isRateLimited(`reset:ip:${ip}`, 10, 15 * 60_000)) return { error: "Too many attempts. Please wait 15 minutes and try again." };

  const raw = String(form.get("token") ?? "");
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");

  const parsed = passwordSchema.safeParse(password);
  if (!parsed.success) return { fieldError: parsed.error.issues[0]?.message };
  if (password !== confirm) return { fieldError: "The two passwords don't match." };

  const hash = await hashPassword(password);
  const ok = await db.$transaction(async (tx) => {
    const token = await findUsableToken(raw, tx);
    if (!token) return false;
    // Mark used only if nobody used it a moment ago (two tabs submitting at once).
    const claimed = await tx.userToken.updateMany({ where: { id: token.id, usedAt: null }, data: { usedAt: new Date() } });
    if (claimed.count !== 1) return false;
    await tx.userToken.deleteMany({ where: { userId: token.userId, usedAt: null } }); // any other open links
    await tx.user.update({
      where: { id: token.userId },
      data: {
        passwordHash: hash,
        passwordChangedAt: new Date(),
        sessionVersion: { increment: 1 }, // signs out every existing session
        failedLoginCount: 0,
        lockedUntil: null,
      },
    });
    await tx.auditLog.create({
      data: {
        actorId: token.userId,
        action: token.type === "INVITE" ? "user.invite_accepted" : "auth.password_reset",
        entityType: "User",
        entityId: token.userId,
        ip,
        userAgent: h.get("user-agent")?.slice(0, 512),
      },
    });
    return true;
  });

  if (!ok) return { error: "This link has expired or was already used. Request a new one." };
  redirect("/admin/login/?password=updated");
}
