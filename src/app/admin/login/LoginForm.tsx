"use client";

import { useActionState } from "react";
import PasswordField from "@/components/admin/PasswordField";
import { login, type LoginState } from "./actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="adm-login-form">
      <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} autoFocus /></label>
      <label>Password<PasswordField name="password" autoComplete="current-password" required maxLength={200} /></label>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
