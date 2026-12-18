"use client";

import { useActionState, useState, useTransition } from "react";
import PasswordField from "@/components/admin/PasswordField";
import { getRecaptchaToken, preloadRecaptcha } from "@/lib/forms/recaptcha";
import { login, type LoginState } from "./actions";

export default function LoginForm({ initial = {} }: { initial?: LoginState }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, initial);
  const [verifying, setVerifying] = useState(false);
  const [, startTransition] = useTransition();
  const busy = pending || verifying;

  if (state.step === "code") {
    return (
      <form key="code" action={action} className="adm-login-form">
        <p className="adm-muted">
          We&apos;ve emailed a 6-digit code to <strong>{state.sentTo}</strong>. Enter it to finish signing in. It expires in 10 minutes.
        </p>
        <label>
          Sign-in code
          <input
            name="code"
            className="adm-code-input"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\s*\d{3}\s*\d{3}\s*"
            title="The 6-digit code from the email"
            maxLength={9}
            required
            autoFocus
          />
        </label>
        {state.notice && <p className="adm-ok" role="status">{state.notice}</p>}
        {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
        {/* First submit button: pressing Enter in the code field submits with intent=code. */}
        <button className="adm-btn adm-btn-primary" name="intent" value="code" disabled={busy}>
          {pending ? "Checking…" : "Verify and sign in"}
        </button>
        <p className="adm-login-alt adm-login-links">
          <button type="submit" name="intent" value="resend" formNoValidate className="adm-linkbtn" disabled={busy}>Send a new code</button>
          <span aria-hidden>·</span>
          <button type="submit" name="intent" value="cancel" formNoValidate className="adm-linkbtn" disabled={busy}>Use a different account</button>
        </p>
        <p className="adm-login-alt adm-muted">Can&apos;t find the email? Check your spam folder.</p>
      </form>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setVerifying(true);
    data.set("recaptchaToken", await getRecaptchaToken("login")); // "" when reCAPTCHA is off
    setVerifying(false);
    startTransition(() => action(data));
  }

  return (
    <form key="password" onSubmit={onSubmit} onFocus={preloadRecaptcha} className="adm-login-form">
      {state.notice && <p className="adm-ok" role="status">{state.notice}</p>}
      <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} autoFocus /></label>
      <label>Password<PasswordField name="password" autoComplete="current-password" required maxLength={200} /></label>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      <button className="adm-btn adm-btn-primary" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
