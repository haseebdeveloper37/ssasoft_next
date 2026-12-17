"use client";

import { useActionState } from "react";
import type { SubmissionStatus } from "@prisma/client";
import { SUBMISSION_STATUSES } from "@/lib/submissions";
import { updateSubmission, type FollowUpState } from "./actions";

export default function FollowUpForm({ id, status, notes }: { id: string; status: SubmissionStatus; notes: string }) {
  const [state, action, pending] = useActionState<FollowUpState, FormData>(updateSubmission, {});
  return (
    <form action={action} className="adm-box">
      <h2>Follow-up</h2>
      <input type="hidden" name="id" value={id} />
      <label>Status
        <select name="status" defaultValue={status}>
          {SUBMISSION_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </label>
      <label>Internal notes <small>(never shown to the visitor)</small>
        <textarea name="notes" rows={8} maxLength={20000} defaultValue={notes} placeholder="Called on Monday, sent a proposal…" />
      </label>
      <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Saving…" : "Save"}</button>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      {state.ok && <p className="adm-ok" role="status">{state.ok}</p>}
    </form>
  );
}
