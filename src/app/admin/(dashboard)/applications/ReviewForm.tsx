"use client";

import { useActionState } from "react";
import type { ApplicationStatus } from "@prisma/client";
import { APPLICATION_STATUSES } from "@/lib/jobs";
import { reviewApplication, type ReviewState } from "./actions";

export default function ReviewForm({ id, status, notes }: { id: string; status: ApplicationStatus; notes: string }) {
  const [state, action, pending] = useActionState<ReviewState, FormData>(reviewApplication, {});
  return (
    <form action={action} className="adm-box">
      <h2>Review</h2>
      <input type="hidden" name="id" value={id} />
      <label>Status
        <select name="status" defaultValue={status}>
          {APPLICATION_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </label>
      <label>Internal notes <small>(never shown to the candidate)</small>
        <textarea name="notes" rows={8} maxLength={20000} defaultValue={notes} placeholder="Interview feedback, next steps…" />
      </label>
      <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Saving…" : "Save"}</button>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      {state.ok && <p className="adm-ok" role="status">{state.ok}</p>}
    </form>
  );
}
