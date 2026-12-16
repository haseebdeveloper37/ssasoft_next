"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, type ForgotState } from "./actions";

export default function ForgotForm() {
  const [state, action, pending] = useActionState<ForgotState, FormData>(requestPasswordReset, {});

  if (state.sent) {
    return (
      <div className="adm-login-form" role="status">
        <p>If an account exists for that email, we&apos;ve sent a link to reset the password. It expires in 1 hour.</p>
        <p className="adm-muted">Can&apos;t find it? Check your spam folder, or ask an administrator to reset your password.</p>
        <p><Link href="/admin/login/">← Back to sign in</Link></p>
      </div>
    );
  }

  return (
    <form action={action} className="adm-login-form">
      <p className="adm-muted">Enter your account email and we&apos;ll send you a link to choose a new password.</p>
      <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} autoFocus /></label>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      <button className="adm-btn adm-btn-primary" disabled={pending}>{pending ? "Sending…" : "Send reset link"}</button>
      <p className="adm-login-alt"><Link href="/admin/login/">← Back to sign in</Link></p>
    </form>
  );
}
