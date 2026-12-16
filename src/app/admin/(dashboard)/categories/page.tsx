import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { BLOG_MANAGER_ROLES, requirePageUser } from "@/lib/authz";
import CategoryForm from "./CategoryForm";
import { deleteCategory } from "./actions";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";

export const metadata: Metadata = { title: "Categories" };

export default async function CategoriesPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  await requirePageUser(BLOG_MANAGER_ROLES);
  const { edit } = await searchParams;

  const all = await db.category.findMany({
    select: { id: true, name: true, slug: true, parentId: true, description: true, _count: { select: { posts: true } } },
    orderBy: { name: "asc" },
  });

  // Flatten into tree order with depth, like WordPress's category screen.
  const rows: ((typeof all)[number] & { depth: number })[] = [];
  const walk = (parent: string | null, depth: number) => {
    for (const c of all.filter((x) => x.parentId === parent)) {
      rows.push({ ...c, depth });
      walk(c.id, depth + 1);
    }
  };
  walk(null, 0);
  const editing = edit ? all.find((c) => c.id === edit) ?? null : null;

  return (
    <>
      <h1 className="adm-h1">Categories</h1>
      <div className="adm-two-col">
        <CategoryForm
          editing={editing}
          parents={rows.map((r) => ({ id: r.id, label: " ".repeat(r.depth * 3) + r.name }))}
        />
        <table className="adm-table">
          <thead><tr><th>Name</th><th>Description</th><th>Slug</th><th>Posts</th><th /></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={5} className="adm-muted">No categories yet.</td></tr>}
            {rows.map((c) => (
              <tr key={c.id}>
                <td>
                  <Link className="adm-strong" href={`/admin/categories/?edit=${c.id}`}>
                    {"— ".repeat(c.depth)}{c.name}
                  </Link>
                </td>
                <td className="adm-muted">{c.description?.slice(0, 80) || "—"}</td>
                <td><code>{c.slug}</code></td>
                <td>{c._count.posts}</td>
                <td>
                  <form action={deleteCategory}>
                    <input type="hidden" name="id" value={c.id} />
                    <ConfirmSubmit message="Delete this category? Its posts are kept; they are only removed from this category.">Delete</ConfirmSubmit>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
