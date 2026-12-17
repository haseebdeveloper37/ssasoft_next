"use client";

import { useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { JSONContent } from "@tiptap/react";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { uploadImage } from "@/components/admin/uploadImage";
import { quickCreateCategory, savePost, trashPost, type PostInput } from "./actions";
import { slugify } from "@/lib/slug";
import { postPath } from "@/lib/blog";
import { IMAGE_LIMIT_LABEL } from "@/lib/upload-limits";

type Category = { id: string; name: string; parentId: string | null };
type Status = "DRAFT" | "PUBLISHED" | "SCHEDULED" | "ARCHIVED";

export type PostFormValues = {
  id?: string;
  title: string;
  slug: string;
  content: JSONContent | null;
  excerpt: string;
  status: Status;
  scheduledAt: string | null; // ISO
  publishedAt: string | null; // ISO, read-only
  featuredImage: { id: string; url: string; alt: string } | null;
  categoryIds: string[];
  tags: string[];
  authorId: string | null;
  reviewerUserId: string | null;
  seo: { title: string; description: string; focusKeyword: string; canonicalUrl: string; noindex: boolean };
};

type Props = {
  initial: PostFormValues;
  categories: Category[];
  authors: { id: string; name: string }[] | null; // null = current user can't choose the author
  reviewers: { id: string; name: string }[]; // active dashboard users
  canManageCategories: boolean;
  publicPath: string;
};

/** ISO -> value for <input type="datetime-local"> in the browser's time zone. */
const toLocalInput = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
};

export default function PostForm({ initial, categories: initialCategories, authors, reviewers, canManageCategories, publicPath }: Props) {
  const router = useRouter();
  const [v, setV] = useState(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.id));
  const [categories, setCategories] = useState(initialCategories);
  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const contentRef = useRef<JSONContent | null>(initial.content);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof PostFormValues>(key: K, value: PostFormValues[K]) => setV((prev) => ({ ...prev, [key]: value }));
  const setSeo = (key: keyof PostFormValues["seo"], value: string | boolean) =>
    setV((prev) => ({ ...prev, seo: { ...prev.seo, [key]: value } }));

  // Categories shown as a tree: parents first, children indented under them.
  const categoryTree = useMemo(() => {
    const byParent = new Map<string | null, Category[]>();
    for (const c of categories) byParent.set(c.parentId, [...(byParent.get(c.parentId) ?? []), c]);
    const out: { c: Category; depth: number }[] = [];
    const walk = (parent: string | null, depth: number) => {
      for (const c of (byParent.get(parent) ?? []).sort((a, b) => a.name.localeCompare(b.name))) {
        out.push({ c, depth });
        walk(c.id, depth + 1);
      }
    };
    walk(null, 0);
    return out;
  }, [categories]);

  const submit = (status: Status) => {
    setMessage(null);
    setErrors({});
    const payload: PostInput = {
      id: v.id,
      title: v.title,
      slug: v.slug,
      content: contentRef.current ?? { type: "doc", content: [] },
      excerpt: v.excerpt,
      status,
      scheduledAt: status === "SCHEDULED" && v.scheduledAt ? v.scheduledAt : null,
      featuredImageId: v.featuredImage?.id ?? null,
      featuredImageAlt: v.featuredImage?.alt ?? "",
      categoryIds: v.categoryIds,
      tags: v.tags,
      authorId: v.authorId,
      reviewerUserId: v.reviewerUserId,
      seo: v.seo,
    };
    startTransition(async () => {
      const res = await savePost(payload);
      if (!res.ok) {
        setErrors(res.fieldErrors ?? {});
        setMessage({ kind: "error", text: res.error });
        return;
      }
      setV((prev) => ({ ...prev, id: res.data.id, slug: res.data.slug, status }));
      setSlugTouched(true);
      const label = status === "PUBLISHED" ? "Post published." : status === "SCHEDULED" ? "Post scheduled." : "Saved.";
      setMessage({ kind: "ok", text: label });
      if (!v.id) router.replace(`/admin/posts/${res.data.id}/`);
      else router.refresh();
    });
  };

  const onPickFeatured = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setErrors((e) => ({ ...e, featuredImageId: "" }));
    try {
      const media = await uploadImage(file, v.featuredImage?.alt ?? "");
      set("featuredImage", { id: media.id, url: media.url, alt: media.alt ?? "" });
    } catch (e) {
      setErrors((prev) => ({ ...prev, featuredImageId: e instanceof Error ? e.message : "Upload failed." }));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const addTags = (raw: string) => {
    const names = raw.split(",").map((t) => t.trim()).filter(Boolean);
    if (!names.length) return;
    setV((prev) => {
      const existing = new Set(prev.tags.map((t) => t.toLowerCase()));
      return { ...prev, tags: [...prev.tags, ...names.filter((n) => !existing.has(n.toLowerCase()))] };
    });
    setTagInput("");
  };

  const [newCat, setNewCat] = useState({ open: false, name: "", parentId: "" });
  const createCategory = () =>
    startTransition(async () => {
      const res = await quickCreateCategory({ name: newCat.name, parentId: newCat.parentId || null });
      if (!res.ok) return setMessage({ kind: "error", text: res.error });
      setCategories((prev) => [...prev, res.data]);
      setV((prev) => ({ ...prev, categoryIds: [...prev.categoryIds, res.data.id] }));
      setNewCat({ open: false, name: "", parentId: "" });
    });

  // Moves the post to the Trash (it leaves the site); it can be restored or permanently deleted from there.
  const onTrash = () => {
    if (!v.id) return;
    startTransition(async () => {
      const res = await trashPost(v.id!);
      if (!res.ok) return setMessage({ kind: "error", text: res.error });
      router.replace("/admin/posts/");
    });
  };

  const isLive = initial.status === "PUBLISHED";

  return (
    <form className="adm-post-form" onSubmit={(e) => e.preventDefault() /* only the buttons save; Enter in a field must not publish */}>
      <div className="adm-post-main">
        <label className="adm-sr" htmlFor="title">Title</label>
        <input id="title" className={`adm-title-input${errors.title ? " is-invalid" : ""}`} placeholder="Add title"
          value={v.title} maxLength={255} required
          onChange={(e) => {
            const title = e.target.value;
            setV((prev) => ({ ...prev, title, slug: slugTouched ? prev.slug : slugify(title) }));
          }} />
        {errors.title && <p className="adm-field-error">{errors.title}</p>}

        <div className="adm-permalink">
          <span>Permalink:</span>
          <code>{publicPath.replace(/[^/]+\/$/, "")}</code>
          <input aria-label="Slug" value={v.slug} maxLength={200}
            onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }}
            onBlur={() => set("slug", slugify(v.slug || v.title))} />
          <code>/</code>
        </div>

        <RichTextEditor initialContent={initial.content} invalid={Boolean(errors.content)}
          onChange={(json) => { contentRef.current = json; }} />
        {errors.content && <p className="adm-field-error">{errors.content}</p>}

        <section className="adm-box">
          <h2>Excerpt</h2>
          <textarea rows={3} maxLength={1000} value={v.excerpt} onChange={(e) => set("excerpt", e.target.value)}
            placeholder="Short summary shown on the blog listing and used as the meta description if none is set." />
        </section>

        <section className="adm-box">
          <h2>SEO</h2>
          <div className="adm-grid-2">
            <label>Meta title
              <input value={v.seo.title} maxLength={255} onChange={(e) => setSeo("title", e.target.value)} placeholder={v.title} />
              <small>{v.seo.title.length}/60 recommended</small>
            </label>
            <label>Focus keyword
              <input value={v.seo.focusKeyword} maxLength={255} onChange={(e) => setSeo("focusKeyword", e.target.value)} />
            </label>
          </div>
          <label>Meta description
            <textarea rows={2} maxLength={500} value={v.seo.description} onChange={(e) => setSeo("description", e.target.value)} />
            <small>{v.seo.description.length}/160 recommended</small>
          </label>
          <label>Canonical URL <small>(leave empty to use this post&apos;s own URL)</small>
            <input type="url" value={v.seo.canonicalUrl} onChange={(e) => setSeo("canonicalUrl", e.target.value)} placeholder="https://" />
            {errors["seo.canonicalUrl"] && <span className="adm-field-error">{errors["seo.canonicalUrl"]}</span>}
          </label>
          <label className="adm-check">
            <input type="checkbox" checked={v.seo.noindex} onChange={(e) => setSeo("noindex", e.target.checked)} />
            Hide from search engines (noindex)
          </label>
        </section>
      </div>

      <aside className="adm-post-side">
        <section className="adm-box">
          <h2>Publish</h2>
          <label>Status
            <select value={v.status} onChange={(e) => set("status", e.target.value as Status)}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="SCHEDULED">Scheduled</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </label>
          {v.status === "SCHEDULED" && (
            <label>Publish on
              <input type="datetime-local" value={toLocalInput(v.scheduledAt)}
                onChange={(e) => set("scheduledAt", e.target.value ? new Date(e.target.value).toISOString() : null)} />
              {errors.scheduledAt && <span className="adm-field-error">{errors.scheduledAt}</span>}
            </label>
          )}
          {/* Fixed locale so server and browser agree; the time zone can still differ (server vs. viewer),
              so the browser's local time is allowed to replace the server's after hydration. */}
          {initial.publishedAt && (
            <p className="adm-muted" suppressHydrationWarning>
              First published {new Date(initial.publishedAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
            </p>
          )}
          {authors && (
            <label>Author
              <select value={v.authorId ?? ""} onChange={(e) => set("authorId", e.target.value || null)}>
                <option value="">Me</option>
                {authors.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </label>
          )}
          <label>Reviewed by
            <select value={v.reviewerUserId ?? ""} onChange={(e) => set("reviewerUserId", e.target.value || null)}>
              <option value="">— No reviewer —</option>
              {reviewers.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            {errors.reviewerUserId && <span className="adm-field-error">{errors.reviewerUserId}</span>}
          </label>
          <div className="adm-publish-actions">
            <button type="button" className="adm-btn" disabled={pending} onClick={() => submit("DRAFT")}>
              {isLive ? "Switch to draft" : "Save draft"}
            </button>
            <button type="button" className="adm-btn adm-btn-primary" disabled={pending}
              onClick={() => submit(v.status === "DRAFT" ? "PUBLISHED" : v.status)}>
              {pending ? "Saving…" : v.status === "SCHEDULED" ? "Schedule" : v.status === "ARCHIVED" ? "Save" : isLive ? "Update" : "Publish"}
            </button>
          </div>
          {message && <p className={message.kind === "ok" ? "adm-ok" : "adm-field-error"} role="status">{message.text}</p>}
          {v.id && v.status === "PUBLISHED" && initial.status === "PUBLISHED" && (
            <p><a href={postPath(v.slug)} target="_blank" rel="noopener">View post ↗</a></p>
          )}
          {v.id && (
            <button type="button" className="adm-link-danger" disabled={pending} onClick={onTrash}>Move to Trash</button>
          )}
        </section>

        <section className="adm-box">
          <h2>Categories</h2>
          <div className="adm-cat-list">
            {categoryTree.length === 0 && <p className="adm-muted">No categories yet.</p>}
            {categoryTree.map(({ c, depth }) => (
              <label key={c.id} className="adm-check" style={{ paddingLeft: depth * 16 }}>
                <input type="checkbox" checked={v.categoryIds.includes(c.id)}
                  onChange={(e) => set("categoryIds", e.target.checked ? [...v.categoryIds, c.id] : v.categoryIds.filter((id) => id !== c.id))} />
                {c.name}
              </label>
            ))}
          </div>
          {canManageCategories && (newCat.open ? (
            <div className="adm-new-cat">
              <input autoFocus placeholder="New category name" value={newCat.name} maxLength={200}
                onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); createCategory(); } }} />
              <select value={newCat.parentId} onChange={(e) => setNewCat({ ...newCat, parentId: e.target.value })}>
                <option value="">— Parent category —</option>
                {categoryTree.map(({ c, depth }) => <option key={c.id} value={c.id}>{" ".repeat(depth * 3) + c.name}</option>)}
              </select>
              <div className="adm-row">
                <button type="button" className="adm-btn" disabled={pending || !newCat.name.trim()} onClick={createCategory}>Add category</button>
                <button type="button" className="adm-link" onClick={() => setNewCat({ open: false, name: "", parentId: "" })}>Cancel</button>
              </div>
            </div>
          ) : (
            <button type="button" className="adm-link" onClick={() => setNewCat({ ...newCat, open: true })}>+ Add new category</button>
          ))}
        </section>

        <section className="adm-box">
          <h2>Tags</h2>
          <div className="adm-row">
            <input value={tagInput} placeholder="Add tags, separated by commas" onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTags(tagInput); } }} />
            <button type="button" className="adm-btn" onClick={() => addTags(tagInput)}>Add</button>
          </div>
          <ul className="adm-tags">
            {v.tags.map((t) => (
              <li key={t}>{t}<button type="button" aria-label={`Remove tag ${t}`} onClick={() => set("tags", v.tags.filter((x) => x !== t))}>×</button></li>
            ))}
          </ul>
        </section>

        <section className="adm-box">
          <h2>Featured image</h2>
          {v.featuredImage ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of an uploaded file */}
              <img className="adm-featured-preview" src={v.featuredImage.url} alt={v.featuredImage.alt} />
              <label>Alt text
                <input value={v.featuredImage.alt} maxLength={500} placeholder="Describe the image"
                  onChange={(e) => set("featuredImage", { ...v.featuredImage!, alt: e.target.value })} />
              </label>
              <div className="adm-row">
                <button type="button" className="adm-link" disabled={uploading} onClick={() => fileRef.current?.click()}>Replace</button>
                <button type="button" className="adm-link-danger" onClick={() => set("featuredImage", null)}>Remove featured image</button>
              </div>
            </>
          ) : (
            <button type="button" className="adm-dropzone" disabled={uploading} onClick={() => fileRef.current?.click()}>
              {uploading ? "Uploading…" : "Set featured image"}
              <small>JPG, PNG, WebP, GIF or AVIF · max {IMAGE_LIMIT_LABEL} · 1200×630 or larger recommended</small>
            </button>
          )}
          <input ref={fileRef} type="file" hidden accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            onChange={(e) => onPickFeatured(e.target.files?.[0])} />
          {errors.featuredImageId && <p className="adm-field-error">{errors.featuredImageId}</p>}
        </section>
      </aside>
    </form>
  );
}
