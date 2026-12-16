"use client";

import { useActionState, useState } from "react";
import { deleteUser, sendPasswordEmail, setUserPassword, signOutEverywhere, unlockUser, type UserActionState } from "./actions";
import { CopyLink, PasswordInput } from "./fields";

type Action = (prev: UserActionState, form: FormData) => Promise<UserActionState>;

function Result({ state }: { state: UserActionState }) {
  return (
    <>
      {state.ok && <p className="adm-ok" role="status">{state.ok}</p>}
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      {state.link && (
        <>
          <CopyLink url={state.link.url} />
          <p className="adm-muted">Works once; expires in {state.link.expires}.</p>
        </>
      )}
    </>
  );
}

function OneClick({ id, action, label, help, confirm }: { id: string; action: Action; label: string; help: string; confirm?: string }) {
  const [state, run, pending] = useActionState<UserActionState, FormData>(action, {});
  return (
    <form action={run} onSubmit={(e) => { if (confirm && !window.confirm(confirm)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <button className="adm-btn" disabled={pending}>{pending ? "Working…" : label}</button>
      <p className="adm-muted">{help}</p>
      <Result state={state} />
    </form>
  );
}

function SetPassword({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const [state, run, pending] = useActionState<UserActionState, FormData>(setUserPassword, {});
  if (!open) {
    return (
      <div>
        <button type="button" className="adm-btn" onClick={() => setOpen(true)}>Set a new password…</button>
        <p className="adm-muted">Choose the password yourself, e.g. if the user can&apos;t receive email.</p>
      </div>
    );
  }
  return (
    <form action={run}>
      <input type="hidden" name="id" value={id} />
      <label>New password
        <PasswordInput invalid={Boolean(state.fieldErrors?.password)} />
        {state.fieldErrors?.password && <p className="adm-field-error">{state.fieldErrors.password}</p>}
      </label>
      <div className="adm-row">
        <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Saving…" : "Save password"}</button>
        <button type="button" className="adm-link" onClick={() => setOpen(false)}>Cancel</button>
      </div>
      <Result state={state} />
    </form>
  );
}

function DeleteUser({ id, email }: { id: string; email: string }) {
  const [state, run, pending] = useActionState<UserActionState, FormData>(deleteUser, {});
  return (
    <form action={run}>
      <input type="hidden" name="id" value={id} />
      <p className="adm-muted">
        Permanently removes the login. Their posts and author profile stay. Prefer <strong>deactivating</strong> if they might come back.
      </p>
      <label><span>Type <code>{email}</code> to confirm</span>
        <input name="confirm" autoComplete="off" className={state.fieldErrors?.confirm ? "is-invalid" : ""} />
        {state.fieldErrors?.confirm && <p className="adm-field-error">{state.fieldErrors.confirm}</p>}
      </label>
      <button className="adm-btn adm-btn-danger" disabled={pending}>{pending ? "Deleting…" : "Delete user"}</button>
      <Result state={state} />
    </form>
  );
}

export default function SecurityPanel({ id, email, active, locked, pendingInvite }: {
  id: string; email: string; active: boolean; locked: boolean; pendingInvite: boolean;
}) {
  return (
    <>
      <section className="adm-box adm-stack">
        <h2>Password &amp; sign-in</h2>
        {active ? (
          <OneClick id={id} action={sendPasswordEmail}
            label={pendingInvite ? "Resend invitation email" : "Send password reset email"}
            help={pendingInvite ? "Emails a new invitation link (valid 7 days). Older links stop working." : "Emails a link to choose a new password (valid 1 hour)."} />
        ) : (
          <p className="adm-muted">Activate the account to send password emails.</p>
        )}
        <SetPassword id={id} />
        {locked && <OneClick id={id} action={unlockUser} label="Unlock account" help="Locked after 5 wrong passwords. Unlocking lets them try again now." />}
        <OneClick id={id} action={signOutEverywhere} label="Sign out everywhere" confirm="Sign this user out on every device?"
          help="Ends all of their sessions, e.g. after a lost laptop." />
      </section>
      <section className="adm-box adm-danger-box">
        <h2>Delete user</h2>
        <DeleteUser id={id} email={email} />
      </section>
    </>
  );
}
