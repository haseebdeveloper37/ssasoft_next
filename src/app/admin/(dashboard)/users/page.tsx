import type { Metadata } from "next";
import Link from "next/link";
import type { Prisma, Role } from "@prisma/client";
import { db } from "@/lib/db";
import { requirePageUser, USER_ADMIN_ROLES } from "@/lib/authz";
import { ROLE_LABEL, ROLES } from "@/lib/roles";
import { STATUS_LABEL, statusSelect, userStatus } from "./status";

export const metadata: Metadata = { title: "Users" };

type Search = { role?: string; q?: string; inactive?: string; deleted?: string };

const fmt = (d: Date | null) => (d ? d.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "—");

export default async function UsersPage({ searchParams }: { searchParams: Promise<Search> }) {
  const me = await requirePageUser(USER_ADMIN_ROLES);
  const sp = await searchParams;
  const role = ROLES.some((r) => r.value === sp.role) ? (sp.role as Role) : undefined;
  const q = sp.q?.trim().slice(0, 100);
  const showInactive = sp.inactive === "1";

  const base: Prisma.UserWhereInput = {
    ...(q ? { OR: [{ name: { contains: q } }, { email: { contains: q.toLowerCase() } }] } : {}),
    ...(showInactive ? { active: false } : {}),
  };
  const [users, counts, inactiveCount] = await Promise.all([
    db.user.findMany({
      where: { ...base, role },
      orderBy: [{ active: "desc" }, { name: "asc" }],
      select: {
        id: true, name: true, email: true, role: true, createdAt: true, ...statusSelect,
        author: { select: { _count: { select: { posts: true } } } },
      },
    }),
    db.user.groupBy({ by: ["role"], where: base, _count: true }),
    db.user.count({ where: { active: false } }),
  ]);
  const countOf = (r: Role) => counts.find((c) => c.role === r)?._count ?? 0;
  const all = counts.reduce((n, c) => n + c._count, 0);

  const href = (over: Partial<Search>) => {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries({ role, q, inactive: showInactive ? "1" : undefined, ...over })) if (v) params.set(k, String(v));
    const s = params.toString();
    return `/admin/users/${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">Users</h1>
        <Link className="adm-btn" href="/admin/users/new/">Add New User</Link>
      </div>
      {sp.deleted && <p className="adm-ok">The user was deleted. Their posts and author profile were kept.</p>}

      <div className="adm-filters">
        <nav className="adm-status-tabs">
          <Link href={href({ role: undefined })} aria-current={!role ? "page" : undefined}>All ({all})</Link>
          {ROLES.map((r) => (
            <Link key={r.value} href={href({ role: r.value })} aria-current={role === r.value ? "page" : undefined}>
              {r.label} ({countOf(r.value)})
            </Link>
          ))}
          {(inactiveCount > 0 || showInactive) && (
            <Link href={href({ inactive: showInactive ? undefined : "1" })} aria-current={showInactive ? "page" : undefined}>
              {showInactive ? "✕ Inactive only" : `Inactive (${inactiveCount})`}
            </Link>
          )}
        </nav>
        <form className="adm-row" action="/admin/users/">
          {role && <input type="hidden" name="role" value={role} />}
          {showInactive && <input type="hidden" name="inactive" value="1" />}
          <input name="q" defaultValue={q} placeholder="Name or email" aria-label="Search by name or email" />
          <button className="adm-btn">Search</button>
        </form>
      </div>

      <table className="adm-table">
        <thead>
          <tr><th>Name</th><th>Role</th><th>Status</th><th>Posts</th><th>Last sign-in</th><th>Added</th></tr>
        </thead>
        <tbody>
          {users.length === 0 && <tr><td colSpan={6} className="adm-muted">No users found.</td></tr>}
          {users.map((u) => {
            const status = userStatus(u);
            return (
              <tr key={u.id}>
                <td>
                  <Link className="adm-strong" href={`/admin/users/${u.id}/`}>{u.name}</Link>
                  {u.id === me.id && <span className="adm-muted"> (you)</span>}
                  <div className="adm-muted">{u.email}</div>
                </td>
                <td><span className={`adm-badge adm-badge-role-${u.role.toLowerCase()}`}>{ROLE_LABEL[u.role]}</span></td>
                <td><span className={`adm-badge adm-badge-user-${status}`}>{STATUS_LABEL[status]}</span></td>
                <td>{u.author?._count.posts ?? 0}</td>
                <td className="adm-muted">{fmt(u.lastLoginAt)}</td>
                <td className="adm-muted">{u.createdAt.toLocaleDateString("en-GB", { dateStyle: "medium" })}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
