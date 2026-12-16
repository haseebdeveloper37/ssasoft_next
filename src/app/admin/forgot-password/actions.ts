"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { issueUserToken } from "@/lib/passwords";
import { sendPasswordResetEmail } from "@/lib/account-emails";
import { clientIp, isRateLimited } from "@/lib/rate-limit";

export type ForgotState = { sent?: boolean; error?: string };

const emailSchema = z.string().trim().toLowerCase().email().max(254);

export async function requestPasswordReset(_prev: ForgotState, form: FormData): Promise<ForgotState> {
  const parsed = emailSchema.safeParse(form.get("email"));
  if (!parsed.success) return { error: "Enter a valid email address." };
  const email = parsed.data;

  const h = await headers();
  const ip = clientIp(h);
  if (isRateLimited(`forgot:ip:${ip}`, 5, 15 * 60_000)) return { error: "Too many requests. Please wait 15 minutes and try again." };

  // The answer is the same whether or not the email has an account, so the form can't be used
  // to find out who has a dashboard login. Per-email limit stops someone flooding a mailbox.
  if (isRateLimited(`forgot:email:${email}`, 3, 60 * 60_000)) return { sent: true };

  const user = await db.user.findUnique({ where: { email }, select: { id: true, name: true, email: true, active: true } });
  if (user?.active) {
    const token = await db.$transaction(async (tx) => {
      const raw = await issueUserToken(tx, user.id, "PASSWORD_RESET");
      await tx.auditLog.create({
        data: { action: "auth.password_reset_request", entityType: "User", entityId: user.id, ip, userAgent: h.get("user-agent")?.slice(0, 512) },
      });
      return raw;
    });
    // Send after the response, so the reply takes the same time for known and unknown emails.
    after(async () => {
      try {
        await sendPasswordResetEmail(user, token);
      } catch (err) {
        console.error("[forgot-password] email failed:", err);
      }
    });
  }
  return { sent: true };
}
