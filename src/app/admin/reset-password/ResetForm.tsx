"use client";

import Link from "next/link";
import { useActionState } from "react";
import { MIN_PASSWORD_LENGTH } from "@/lib/roles";
import PasswordField from "@/components/admin/PasswordField";
import { resetPassword, type ResetState } from "./actions";

export default function ResetForm({ token, email, submitLabel }: { token: string; email: string; submitLabel: string }) {
  const [state, action, pending] = useActionState<ResetState, FormData>(resetPassword, {});
  return (
    <form action={action} className="adm-login-form">
      <input type="hidden" name="token" value={token} />
      {/* Lets password managers save the new password against the right account. */}
      <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />
      <label>New password <small>(at least {MIN_PASSWORD_LENGTH} characters)</small>
        <PasswordField name="password" autoComplete="new-password" required minLength={MIN_PASSWORD_LENGTH} maxLength={72} autoFocus
          className={state.fieldError ? "is-invalid" : ""} />
      </label>
      <label>Confirm new password
        <PasswordField name="confirm" autoComplete="new-password" required minLength={MIN_PASSWORD_LENGTH} maxLength={72}
          className={state.fieldError ? "is-invalid" : ""} />
      </label>
      {state.fieldError && <p className="adm-field-error" role="alert">{state.fieldError}</p>}
      {state.error && (
        <p className="adm-field-error" role="alert">
          {state.error} <Link href="/admin/forgot-password/">Request a new link</Link>
        </p>
      )}
      <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Saving…" : submitLabel}</button>
    </form>
  );
}
