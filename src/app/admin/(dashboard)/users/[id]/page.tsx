import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requirePageUser, USER_ADMIN_ROLES } from "@/lib/authz";
import { ROLE_LABEL, ROLES } from "@/lib/roles";
import UserForm from "../UserForm";
import SecurityPanel from "../SecurityPanel";
import PublicProfileForm from "@/components/admin/PublicProfileForm";
import { loadPublicProfile } from "@/lib/authors";
import { authorPath } from "@/lib/blog";
import { STATUS_LABEL, statusSelect, userStatus } from "../status";

export const metadata: Metadata = { title: "Edit User" };

const fmt = (d: Date | null | undefined) => (d ? d.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "—");

const ACTION_LABEL: Record<string, string> = {
  "user.create": "Account created",
  "user.update": "Profile updated",
  "user.profile": "Public profile updated",
  "user.role_change": "Role changed",
  "user.activate": "Account activated",
  "user.deactivate": "Account deactivated",
  "user.password_set": "Password set by an admin",
  "user.password_reset_sent": "Password reset email sent",
  "user.invite_resend": "Invitation re-sent",
  "user.invite_accepted": "Invitation accepted",
  "user.unlock": "Account unlocked",
  "user.sign_out_everywhere": "Signed out everywhere",
  "user.password_change": "Changed own password",
  "auth.login_failed": "Failed sign-in attempt",
  "auth.2fa_sent": "Sign-in code emailed",
  "auth.2fa_failed": "Wrong sign-in code entered",
  "auth.password_reset_request": "Requested a password reset",
  "auth.password_reset": "Reset password via email link",
};

const CREATED_NOTICE: Record<string, string> = {
  invited: "User added. We've emailed them an invitation link to set their password (valid 7 days).",
  password: "User added. Give them their password securely; they can change it later under My account.",
};

export default async function EditUserPage({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string }>;
}) {
  const me = await requirePageUser(USER_ADMIN_ROLES);
  const { id } = await params;
  const { created } = await searchParams;

  const user = await db.user.findUnique({
    where: { id },
    select: {
      id: true, name: true, email: true, role: true, createdAt: true, failedLoginCount: true, ...statusSelect,
      author: { select: { slug: true, _count: { select: { posts: true } } } },
    },
  });
  if (!user) notFound();

  const isSelf = user.id === me.id;
  const status = userStatus(user);
  const locked = Boolean(user.lockedUntil && user.lockedUntil > new Date());

  const activity = await db.auditLog.findMany({
    where: {
      OR: [{ entityType: "User", entityId: user.id }, { actorId: user.id, action: { startsWith: "user." } }],
      action: { in: Object.keys(ACTION_LABEL) },
    },
    orderBy: { createdAt: "desc" },
    take: 20,
    select: { id: true, action: true, createdAt: true, entityId: true, changes: true, actor: { select: { id: true, name: true } } },
  });

  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">
          {user.name} <span className={`adm-badge adm-badge-user-${status}`}>{STATUS_LABEL[status]}</span>
        </h1>
        <Link className="adm-btn" href="/admin/users/new/">Add New</Link>
      </div>
      <p><Link href="/admin/users/">← All users</Link></p>
      {created && CREATED_NOTICE[created] && <p className="adm-ok" role="status">{CREATED_NOTICE[created]}</p>}

      <div className="adm-side-layout">
        <div>
          <UserForm mode="edit" roles={ROLES} isSelf={isSelf}
            user={{ id: user.id, name: user.name, email: user.email, role: user.role, active: user.active }} />

          <PublicProfileForm profile={await loadPublicProfile(user)} self={isSelf} />

          <section className="adm-box">
            <h2>Activity</h2>
            {activity.length === 0 ? (
              <p className="adm-muted">Nothing recorded yet.</p>
            ) : (
              <ul className="adm-timeline">
                {activity.map((a) => {
                  const role = a.action === "user.role_change" ? (a.changes as { from?: keyof typeof ROLE_LABEL; to?: keyof typeof ROLE_LABEL } | null) : null;
                  return (
                    <li key={a.id}>
                      <strong>{ACTION_LABEL[a.action]}</strong>
                      {role?.from && role.to && <> : {ROLE_LABEL[role.from]} → {ROLE_LABEL[role.to]}</>}
                      <span className="adm-muted">
                        {a.actor && a.actor.id !== user.id ? ` · by ${a.actor.name}` : ""} · {fmt(a.createdAt)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        <aside>
          <section className="adm-box">
            <h2>Account</h2>
            <dl className="adm-dl">
              <div><dt>Role</dt><dd><span className={`adm-badge adm-badge-role-${user.role.toLowerCase()}`}>{ROLE_LABEL[user.role]}</span></dd></div>
              <div><dt>Added</dt><dd>{fmt(user.createdAt)}</dd></div>
              <div><dt>Last sign-in</dt><dd>{fmt(user.lastLoginAt)}</dd></div>
              <div><dt>Password set</dt><dd>{fmt(user.passwordChangedAt)}</dd></div>
              {locked && <div><dt>Locked until</dt><dd>{fmt(user.lockedUntil)}</dd></div>}
              {!locked && user.failedLoginCount > 0 && <div><dt>Failed sign-ins</dt><dd>{user.failedLoginCount} in a row</dd></div>}
              <div>
                <dt>Blog posts</dt>
                <dd>
                  {user.author ? (
                    <Link href={authorPath(user.author.slug)} target="_blank">{user.author._count.posts} (author page ↗)</Link>
                  ) : "0"}
                </dd>
              </div>
            </dl>
          </section>

          {isSelf ? (
            <section className="adm-box">
              <h2>Your account</h2>
              <p>To change your own password or sign out other devices, use <Link href="/admin/account/">My account</Link>.</p>
            </section>
          ) : (
            <SecurityPanel id={user.id} email={user.email} active={user.active} locked={locked}
              pendingInvite={status === "invited" || status === "invite-expired"} />
          )}
        </aside>
      </div>
    </>
  );
}
