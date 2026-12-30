"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma, type Role, type User } from "@prisma/client";
import { db } from "@/lib/db";
import { ForbiddenError, requireUser, USER_ADMIN_ROLES, type SessionUser } from "@/lib/authz";
import { hashPassword, issueUserToken, passwordLink, passwordSchema, unusablePasswordHash } from "@/lib/passwords";
import { sendInviteEmail, sendPasswordResetEmail } from "@/lib/account-emails";

// Rules enforced here (never trust the UI):
//  • Only Administrators can manage users.
//  • Nobody can change their own role, deactivate or delete themselves (use My account for your own profile).
//  • There must always be at least one active Administrator.

export type UserActionState = {
  ok?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
  /** A one-time link to hand over manually when the email could not be sent. */
  link?: { url: string; expires: string };
  createdId?: string;
};

const ROLE_VALUES = ["ADMIN", "EDITOR", "AUTHOR", "HR"] as const;

const profileSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(191, "Name is too long."),
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(254),
  role: z.enum(ROLE_VALUES, { error: "Choose a role." }),
});

const idSchema = z.string().cuid();

function fieldErrorsOf(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[issue.path.join(".") || "form"] ??= issue.message;
  return out;
}

function fail(err: unknown): UserActionState {
  if (err instanceof ForbiddenError) return { error: err.message };
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
    return { error: "Please fix the highlighted fields.", fieldErrors: { email: "Another user already has this email." } };
  }
  console.error("[admin/users]", err);
  return { error: "Something went wrong. Please try again." };
}

async function audit(tx: Prisma.TransactionClient, actorId: string, action: string, entityId: string, changes?: Prisma.InputJsonValue) {
  const h = await headers();
  await tx.auditLog.create({
    data: {
      actorId,
      action,
      entityType: "User",
      entityId,
      changes,
      ip: (h.get("x-forwarded-for")?.split(",")[0] ?? "").trim().slice(0, 45) || null,
      userAgent: h.get("user-agent")?.slice(0, 512),
    },
  });
}

async function loadTarget(rawId: unknown): Promise<User> {
  const id = idSchema.safeParse(rawId);
  if (!id.success) throw new ForbiddenError("Unknown user.");
  const target = await db.user.findUnique({ where: { id: id.data } });
  if (!target) throw new ForbiddenError("This user no longer exists.");
  return target;
}

function assertNotSelf(actor: SessionUser, target: User, what: string) {
  if (actor.id === target.id) throw new ForbiddenError(`You can't ${what} your own account here. Use My account instead.`);
}

/** Throws if `target` is the last active Administrator and is about to lose that status. */
async function assertKeepsAnAdmin(target: User) {
  if (target.role !== "ADMIN" || !target.active) return;
  const others = await db.user.count({ where: { role: "ADMIN", active: true, id: { not: target.id } } });
  if (others === 0) throw new ForbiddenError("This is the only active Administrator. Make someone else an Administrator first.");
}

const expiresText = (ms: number) => (ms >= 86_400_000 ? `${Math.round(ms / 86_400_000)} days` : `${Math.round(ms / 3_600_000)} hour`);

/** Never signed in and never chose a password: still an invitation, not a reset. */
const isPendingInvite = (u: User) => !u.lastLoginAt && !u.passwordChangedAt;

// ─── Create ──────────────────────────────────────────────────────────────────

export async function createUser(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  let created: { id: string; token: string | null; user: { name: string; email: string; role: Role } };
  let actor: SessionUser;
  try {
    actor = await requireUser(USER_ADMIN_ROLES);
    const parsed = profileSchema.safeParse({ name: form.get("name"), email: form.get("email"), role: form.get("role") });
    if (!parsed.success) return { error: "Please fix the highlighted fields.", fieldErrors: fieldErrorsOf(parsed.error) };
    const data = parsed.data;

    const setup = form.get("setup") === "password" ? "password" : "invite";
    let passwordHash: string;
    if (setup === "password") {
      const pw = passwordSchema.safeParse(form.get("password"));
      if (!pw.success) return { error: "Please fix the highlighted fields.", fieldErrors: { password: pw.error.issues[0]!.message } };
      passwordHash = await hashPassword(pw.data);
    } else passwordHash = await unusablePasswordHash();

    if (await db.user.findUnique({ where: { email: data.email }, select: { id: true } })) {
      return { error: "Please fix the highlighted fields.", fieldErrors: { email: "Another user already has this email." } };
    }

    const a = actor;
    created = await db.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { ...data, passwordHash, passwordChangedAt: setup === "password" ? new Date() : null },
      });
      const token = setup === "invite" ? await issueUserToken(tx, user.id, "INVITE") : null;
      await audit(tx, a.id, "user.create", user.id, { email: data.email, role: data.role, setup });
      return { id: user.id, token, user: { name: user.name, email: user.email, role: user.role } };
    });
  } catch (err) {
    return fail(err);
  }

  revalidatePath("/admin/users/");
  if (created.token) {
    try {
      await sendInviteEmail(created.user, created.token, actor.name ?? "An administrator");
    } catch (err) {
      console.error("[admin/users] invite email failed:", err);
      return {
        createdId: created.id,
        ok: `${created.user.name} was added, but the invitation email could not be sent.`,
        link: { url: passwordLink(created.token), expires: expiresText(7 * 86_400_000) },
      };
    }
    redirect(`/admin/users/${created.id}/?created=invited`);
  }
  redirect(`/admin/users/${created.id}/?created=password`);
}

// ─── Update profile, role, active ────────────────────────────────────────────

export async function updateUser(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  try {
    const actor = await requireUser(USER_ADMIN_ROLES);
    const target = await loadTarget(form.get("id"));
    const parsed = profileSchema.safeParse({ name: form.get("name"), email: form.get("email"), role: form.get("role") ?? target.role });
    if (!parsed.success) return { error: "Please fix the highlighted fields.", fieldErrors: fieldErrorsOf(parsed.error) };
    const data = parsed.data;
    const active = form.get("active") === "on";

    if (actor.id === target.id && (data.role !== target.role || !active)) {
      throw new ForbiddenError("You can't change your own role or deactivate your own account.");
    }
    if (data.role !== "ADMIN" || !active) await assertKeepsAnAdmin(target);

    if (data.email !== target.email && (await db.user.findUnique({ where: { email: data.email }, select: { id: true } }))) {
      return { error: "Please fix the highlighted fields.", fieldErrors: { email: "Another user already has this email." } };
    }

    const changes: Record<string, { from: unknown; to: unknown }> = {};
    if (data.name !== target.name) changes.name = { from: target.name, to: data.name };
    if (data.email !== target.email) changes.email = { from: target.email, to: data.email };
    if (data.role !== target.role) changes.role = { from: target.role, to: data.role };
    if (active !== target.active) changes.active = { from: target.active, to: active };
    if (!Object.keys(changes).length) return { ok: "No changes to save." };

    await db.$transaction(async (tx) => {
      await tx.user.update({ where: { id: target.id }, data: { ...data, active } });
      if (changes.name) await tx.author.updateMany({ where: { userId: target.id }, data: { name: data.name } }); // public byline and author page
      // Role changes and deactivation already apply on the user's next request (the session is re-checked),
      // and are logged separately so they're easy to find.
      if (changes.role) await audit(tx, actor.id, "user.role_change", target.id, changes.role as Prisma.InputJsonValue);
      if (changes.active) await audit(tx, actor.id, active ? "user.activate" : "user.deactivate", target.id);
      const rest = Object.fromEntries(Object.entries(changes).filter(([k]) => k === "name" || k === "email"));
      if (Object.keys(rest).length) await audit(tx, actor.id, "user.update", target.id, rest as Prisma.InputJsonValue);
    });
    revalidatePath("/admin/users/");
    revalidatePath(`/admin/users/${target.id}/`);
    if (changes.name) {
      revalidatePath("/blog/", "layout");
      revalidatePath("/author/", "layout");
    }
    return { ok: "Changes saved." };
  } catch (err) {
    return fail(err);
  }
}

// ─── Security actions ────────────────────────────────────────────────────────

/** Emails a password-reset link (or a fresh invitation if the user never set a password). */
export async function sendPasswordEmail(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  let target: User, token: string, invite: boolean, actor: SessionUser;
  try {
    actor = await requireUser(USER_ADMIN_ROLES);
    target = await loadTarget(form.get("id"));
    if (!target.active) throw new ForbiddenError("This account is inactive. Activate it first.");
    invite = isPendingInvite(target);
    const t = target, a = actor, inv = invite;
    token = await db.$transaction(async (tx) => {
      const raw = await issueUserToken(tx, t.id, inv ? "INVITE" : "PASSWORD_RESET");
      await audit(tx, a.id, inv ? "user.invite_resend" : "user.password_reset_sent", t.id);
      return raw;
    });
  } catch (err) {
    return fail(err);
  }
  revalidatePath(`/admin/users/${target.id}/`);
  try {
    if (invite) await sendInviteEmail(target, token, actor.name ?? "An administrator");
    else await sendPasswordResetEmail(target, token);
    return { ok: `${invite ? "Invitation" : "Password reset link"} sent to ${target.email}.` };
  } catch (err) {
    console.error("[admin/users] email failed:", err);
    return {
      error: "The email could not be sent. Copy this link and send it to the user yourself:",
      link: { url: passwordLink(token), expires: expiresText(invite ? 7 * 86_400_000 : 3_600_000) },
    };
  }
}

export async function setUserPassword(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  try {
    const actor = await requireUser(USER_ADMIN_ROLES);
    const target = await loadTarget(form.get("id"));
    assertNotSelf(actor, target, "set a password for");
    const pw = passwordSchema.safeParse(form.get("password"));
    if (!pw.success) return { fieldErrors: { password: pw.error.issues[0]!.message } };
    const passwordHash = await hashPassword(pw.data);
    await db.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: target.id },
        data: { passwordHash, passwordChangedAt: new Date(), sessionVersion: { increment: 1 }, failedLoginCount: 0, lockedUntil: null },
      });
      await tx.userToken.deleteMany({ where: { userId: target.id, usedAt: null } });
      await audit(tx, actor.id, "user.password_set", target.id);
    });
    revalidatePath(`/admin/users/${target.id}/`);
    return { ok: "New password saved. The user was signed out everywhere; give them the password securely." };
  } catch (err) {
    return fail(err);
  }
}

export async function signOutEverywhere(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  try {
    const actor = await requireUser(USER_ADMIN_ROLES);
    const target = await loadTarget(form.get("id"));
    assertNotSelf(actor, target, "sign out");
    await db.$transaction(async (tx) => {
      await tx.user.update({ where: { id: target.id }, data: { sessionVersion: { increment: 1 } } });
      await audit(tx, actor.id, "user.sign_out_everywhere", target.id);
    });
    revalidatePath(`/admin/users/${target.id}/`);
    return { ok: "Signed out on every device." };
  } catch (err) {
    return fail(err);
  }
}

export async function unlockUser(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  try {
    const actor = await requireUser(USER_ADMIN_ROLES);
    const target = await loadTarget(form.get("id"));
    await db.$transaction(async (tx) => {
      await tx.user.update({ where: { id: target.id }, data: { failedLoginCount: 0, lockedUntil: null } });
      await audit(tx, actor.id, "user.unlock", target.id);
    });
    revalidatePath("/admin/users/");
    revalidatePath(`/admin/users/${target.id}/`);
    return { ok: "Account unlocked." };
  } catch (err) {
    return fail(err);
  }
}

export async function deleteUser(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  try {
    const actor = await requireUser(USER_ADMIN_ROLES);
    const target = await loadTarget(form.get("id"));
    assertNotSelf(actor, target, "delete");
    await assertKeepsAnAdmin(target);
    if (String(form.get("confirm") ?? "").trim().toLowerCase() !== target.email) {
      return { fieldErrors: { confirm: "Type the user's email address exactly to confirm." } };
    }
    // Their author profile and posts stay (the profile is just unlinked); tokens are deleted;
    // audit entries keep the history with the actor set to null.
    await db.$transaction(async (tx) => {
      await audit(tx, actor.id, "user.delete", target.id, { name: target.name, email: target.email, role: target.role });
      await tx.user.delete({ where: { id: target.id } });
    });
  } catch (err) {
    return fail(err);
  }
  revalidatePath("/admin/users/");
  redirect("/admin/users/?deleted=1");
}
