import type { Metadata } from "next";
import Link from "next/link";
import type { ContentStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { BLOG_ROLES, isBlogManager, requirePageUser } from "@/lib/authz";
import { publishDuePosts } from "@/lib/scheduler";
import TrashActions from "@/components/admin/TrashActions";
import { deletePost, restorePost, trashPost } from "./actions";

export const metadata: Metadata = { title: "Posts" };

const STATUS_LABEL: Record<ContentStatus, string> = {
  DRAFT: "Draft",
  SCHEDULED: "Scheduled",
  PUBLISHED: "Published",
  ARCHIVED: "Archived",
};

type Search = { status?: string; q?: string; denied?: string };

export default async function PostsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const user = await requirePageUser(BLOG_ROLES);
  const sp = await searchParams;
  await publishDuePosts();

  const manager = isBlogManager(user.role);
  const inTrash = sp.status === "TRASH";
  const status = !inTrash && sp.status && sp.status in STATUS_LABEL ? (sp.status as ContentStatus) : undefined;
  const q = sp.q?.trim().slice(0, 100);
  // Authors see only their own posts.
  const scope: Prisma.PostWhereInput = manager ? {} : { author: { userId: user.id } };
  const where: Prisma.PostWhereInput = {
    ...scope,
    trashedAt: inTrash ? { not: null } : null,
    status,
    ...(q ? { title: { contains: q } } : {}), // MySQL collation makes this case-insensitive
  };

  const [posts, counts, trashCount] = await Promise.all([
    db.post.findMany({
      where,
      orderBy: inTrash ? { trashedAt: "desc" } : { updatedAt: "desc" },
      take: 100,
      select: {
        id: true, title: true, status: true, publishedAt: true, scheduledAt: true, updatedAt: true,
        trashedAt: true, statusBeforeTrash: true,
        author: { select: { name: true } },
        categories: { select: { name: true } },
      },
    }),
    db.post.groupBy({ by: ["status"], _count: true, where: { ...scope, trashedAt: null } }),
    db.post.count({ where: { ...scope, trashedAt: { not: null } } }),
  ]);
  const total = counts.reduce((n, c) => n + c._count, 0);

  return (
    <>
      <div className="adm-page-head">
        <h1 className="adm-h1">{inTrash ? "Posts: Trash" : "Posts"}</h1>
        <Link className="adm-btn adm-btn-primary" href="/admin/posts/new/">Add New Post</Link>
      </div>
      {sp.denied && <p className="adm-field-error">You don&apos;t have access to that post.</p>}
      {inTrash && (
        <p className="adm-muted">
          Posts in the Trash are hidden from the site. Restore one to put it back with its previous status, or delete it permanently.
        </p>
      )}

      <div className="adm-filters">
        <nav className="adm-status-tabs">
          <Link href="/admin/posts/" aria-current={!status && !inTrash ? "page" : undefined}>All ({total})</Link>
          {counts.map((c) => (
            <Link key={c.status} href={`/admin/posts/?status=${c.status}`} aria-current={status === c.status ? "page" : undefined}>
              {STATUS_LABEL[c.status]} ({c._count})
            </Link>
          ))}
          {trashCount > 0 && (
            <Link href="/admin/posts/?status=TRASH" className="adm-tab-trash" aria-current={inTrash ? "page" : undefined}>Trash ({trashCount})</Link>
          )}
        </nav>
        <form className="adm-row" action="/admin/posts/">
          {(status || inTrash) && <input type="hidden" name="status" value={inTrash ? "TRASH" : status} />}
          <input name="q" defaultValue={q} placeholder="Search posts" aria-label="Search posts" />
          <button className="adm-btn">Search</button>
        </form>
      </div>

      <table className="adm-table">
        <thead>
          <tr><th>Title</th><th>Author</th><th>Categories</th><th>Status</th><th>Date</th></tr>
        </thead>
        <tbody>
          {posts.length === 0 && (
            <tr><td colSpan={5} className="adm-muted">
              {inTrash ? "The Trash is empty." : <>No posts found. <Link href="/admin/posts/new/">Write your first post</Link>.</>}
            </td></tr>
          )}
          {posts.map((p) => (
            <tr key={p.id}>
              <td>
                {inTrash
                  ? <span className="adm-strong">{p.title || "(no title)"}</span>
                  : <Link className="adm-strong" href={`/admin/posts/${p.id}/`}>{p.title || "(no title)"}</Link>}
                <div>
                  <TrashActions
                    id={p.id} noun="post" trashed={inTrash}
                    onTrash={trashPost} onRestore={restorePost} onDelete={deletePost}
                    deleteBlockedReason={inTrash && !manager && p.publishedAt ? "Only an editor or admin can delete a published post." : undefined}
                  />
                </div>
              </td>
              <td>{p.author.name}</td>
              <td>{p.categories.map((c) => c.name).join(", ") || "—"}</td>
              <td>
                {inTrash
                  ? <span className="adm-muted">Was {STATUS_LABEL[p.statusBeforeTrash ?? "DRAFT"]}</span>
                  : <span className={`adm-badge adm-badge-${p.status.toLowerCase()}`}>{STATUS_LABEL[p.status]}</span>}
              </td>
              <td className="adm-muted">
                {inTrash && p.trashedAt ? <>Trashed<br />{p.trashedAt.toLocaleDateString()}</>
                : p.status === "PUBLISHED" && p.publishedAt ? <>Published<br />{p.publishedAt.toLocaleDateString()}</>
                : p.status === "SCHEDULED" && p.scheduledAt ? <>Scheduled<br />{p.scheduledAt.toLocaleString()}</>
                : <>Last modified<br />{p.updatedAt.toLocaleDateString()}</>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
