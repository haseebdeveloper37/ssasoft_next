"use client";
import { useState } from "react";
import { newsletterSchema } from "@/lib/forms/newsletter";
import { getRecaptchaToken, preloadRecaptcha } from "@/lib/forms/recaptcha";
import RecaptchaNotice from "@/components/forms/RecaptchaNotice";

type State = { status: "idle" | "sending" | "done" | "error"; message?: string };

export default function NewsletterSignup() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { email: String(new FormData(form).get("email") ?? ""), website: String(new FormData(form).get("website") ?? "") };
    const parsed = newsletterSchema.safeParse(data);
    if (!parsed.success) {
      setState({ status: "error", message: parsed.error.issues[0]?.message });
      form.querySelector<HTMLInputElement>("input[name=email]")?.focus();
      return;
    }
    setState({ status: "sending" });
    try {
      const recaptchaToken = await getRecaptchaToken("newsletter");
      const res = await fetch("/api/newsletter/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, recaptchaToken }) });
      const json = (await res.json().catch(() => null)) as { ok: boolean; message: string } | null;
      if (json?.ok) {
        form.reset();
        setState({ status: "done", message: json.message });
      } else {
        setState({ status: "error", message: json?.message ?? "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", message: "We couldn't reach the server. Please try again." });
    }
  }

  const invalid = state.status === "error";
  return (
    <>
    <form className="bi-news-form" onSubmit={onSubmit} onFocus={preloadRecaptcha} noValidate>
      <label htmlFor="bi-news-email" className="sr-only">Your business email</label>
      <input id="bi-news-email" name="email" type="email" autoComplete="email" placeholder="Your business email" maxLength={254}
        aria-invalid={invalid || undefined} aria-describedby="bi-news-status" disabled={state.status === "sending"} />
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="bi-hp" aria-hidden="true" />
      <button type="submit" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending…" : "Subscribe"}</button>
      <p id="bi-news-status" className={"bi-news-status" + (invalid ? " is-error" : "")} role="status">
        {state.message}
      </p>
    </form>
    <RecaptchaNotice className="bi-news-recaptcha" />
    </>
  );
}
