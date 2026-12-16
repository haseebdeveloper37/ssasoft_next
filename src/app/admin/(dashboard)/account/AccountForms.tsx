"use client";

import { useActionState } from "react";
import { MIN_PASSWORD_LENGTH } from "@/lib/roles";
import PasswordField from "@/components/admin/PasswordField";
import { changeMyPassword, updateMyName, type AccountState } from "./actions";

function Messages({ state }: { state: AccountState }) {
  return (
    <>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      {state.ok && <p className="adm-ok" role="status">{state.ok}</p>}
    </>
  );
}

export function NameForm({ name }: { name: string }) {
  const [state, action, pending] = useActionState<AccountState, FormData>(updateMyName, {});
  const error = state.fieldErrors?.name;
  return (
    <form action={action} className="adm-box">
      <h2>Profile</h2>
      <label>Name
        <input name="name" required maxLength={191} defaultValue={name} className={error ? "is-invalid" : ""} />
        {error && <p className="adm-field-error">{error}</p>}
      </label>
      <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Saving…" : "Save"}</button>
      <Messages state={state} />
    </form>
  );
}

export function PasswordForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<AccountState, FormData>(changeMyPassword, {});
  const fe = state.fieldErrors ?? {};
  const field = (name: string, label: string, autoComplete: string, min?: number) => (
    <label>{label}
      <PasswordField name={name} required autoComplete={autoComplete} minLength={min} maxLength={min ? 72 : 200}
        className={fe[name] ? "is-invalid" : ""} />
      {fe[name] && <p className="adm-field-error">{fe[name]}</p>}
    </label>
  );
  return (
    <form action={action} className="adm-box">
      <h2>Change password</h2>
      <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />
      {field("current", "Current password", "current-password")}
      {field("password", `New password (at least ${MIN_PASSWORD_LENGTH} characters)`, "new-password", MIN_PASSWORD_LENGTH)}
      {field("confirm", "Confirm new password", "new-password", MIN_PASSWORD_LENGTH)}
      <p className="adm-muted">You stay signed in here; any other devices are signed out.</p>
      <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Saving…" : "Change password"}</button>
      <Messages state={state} />
    </form>
  );
}
