"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { saveCategory, type CategoryFormState } from "./actions";

type Option = { id: string; label: string };
type Editing = { id: string; name: string; slug: string; parentId: string | null; description: string | null } | null;

export default function CategoryForm({ parents, editing }: { parents: Option[]; editing: Editing }) {
  const [state, action, pending] = useActionState<CategoryFormState, FormData>(saveCategory, {});
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.ok && !editing) formRef.current?.reset();
  }, [state, editing]);

  return (
    <form ref={formRef} action={action} className="adm-box" key={editing?.id ?? "new"}>
      <h2>{editing ? "Edit category" : "Add new category"}</h2>
      {editing && <input type="hidden" name="id" value={editing.id} />}
      <label>Name<input name="name" required maxLength={200} defaultValue={editing?.name} /></label>
      <label>Slug <small>(optional, generated from the name)</small>
        <input name="slug" maxLength={200} defaultValue={editing?.slug} />
      </label>
      <label>Parent category
        <select name="parentId" defaultValue={editing?.parentId ?? ""}>
          <option value="">None</option>
          {parents.filter((p) => p.id !== editing?.id).map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </label>
      <label>Description
        <textarea name="description" rows={4} maxLength={5000} defaultValue={editing?.description ?? ""} />
      </label>
      <div className="adm-row">
        <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Saving…" : editing ? "Update" : "Add category"}</button>
        {editing && <Link className="adm-link" href="/admin/categories/">Cancel</Link>}
      </div>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      {state.ok && <p className="adm-ok" role="status">{state.ok}</p>}
    </form>
  );
}
