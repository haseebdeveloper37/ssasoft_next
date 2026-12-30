"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { BLOG_MANAGER_ROLES, ForbiddenError, requireUser } from "@/lib/authz";
import { slugify } from "@/lib/slug";

export type CategoryFormState = { error?: string; ok?: string };

const schema = z.object({
  id: z.string().cuid().optional().or(z.literal("").transform(() => undefined)),
  name: z.string().trim().min(1, "Name is required.").max(200),
  slug: z.string().trim().max(200).optional(),
  parentId: z.string().cuid().optional().or(z.literal("").transform(() => undefined)),
  description: z.string().trim().max(5000).optional(),
});

/** Create or update a category (form action, used with useActionState). */
export async function saveCategory(_prev: CategoryFormState, form: FormData): Promise<CategoryFormState> {
  let user;
  try {
    user = await requireUser(BLOG_MANAGER_ROLES);
  } catch (e) {
    return { error: e instanceof ForbiddenError ? e.message : "Not allowed." };
  }
  const parsed = schema.safeParse({
    id: form.get("id") ?? undefined,
    name: form.get("name") ?? "",
    slug: form.get("slug") ?? undefined,
    parentId: form.get("parentId") ?? undefined,
    description: form.get("description") ?? undefined,
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  const { id, name, parentId, description } = parsed.data;
  const slug = slugify(parsed.data.slug || name);
  if (!slug) return { error: "The slug must contain letters or numbers." };

  if (id && parentId) {
    // Prevent loops: a category can't be moved under itself or one of its descendants.
    let cursor: string | null = parentId;
    while (cursor) {
      if (cursor === id) return { error: "A category can't be placed under itself or one of its sub-categories." };
      cursor = (await db.category.findUnique({ where: { id: cursor }, select: { parentId: true } }))?.parentId ?? null;
    }
  }
  const clash = await db.category.findFirst({ where: { slug, NOT: id ? { id } : undefined }, select: { id: true } });
  if (clash) return { error: `Another category already uses the slug "${slug}".` };

  const data = { name, slug, parentId: parentId ?? null, description: description || null };
  const saved = id ? await db.category.update({ where: { id }, data }) : await db.category.create({ data });
  await db.auditLog.create({
    data: { actorId: user.id, action: id ? "category.update" : "category.create", entityType: "Category", entityId: saved.id },
  });
  revalidatePath("/admin/categories/");
  revalidatePath("/blog/", "layout");
  revalidatePath("/author/", "layout");
  if (id) redirect("/admin/categories/");
  return { ok: `Category "${saved.name}" added.` };
}

export async function deleteCategory(form: FormData) {
  const user = await requireUser(BLOG_MANAGER_ROLES);
  const id = String(form.get("id") ?? "");
  const category = await db.category.findUnique({ where: { id } });
  if (!category) return;
  await db.$transaction([
    // Sub-categories move up to this category's parent instead of becoming top-level.
    db.category.updateMany({ where: { parentId: id }, data: { parentId: category.parentId } }),
    db.category.delete({ where: { id } }), // posts stay; only the link is removed
    db.auditLog.create({
      data: { actorId: user.id, action: "category.delete", entityType: "Category", entityId: id, changes: { name: category.name, slug: category.slug } },
    }),
  ]);
  revalidatePath("/admin/categories/");
  revalidatePath("/blog/", "layout");
  revalidatePath("/author/", "layout");
}
