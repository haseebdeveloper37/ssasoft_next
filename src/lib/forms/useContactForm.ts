"use client";

import { useId, useState } from "react";
import { contactSchema, HAS_DIGIT, HAS_LETTER, type ContactField, type ContactInput, type ContactResponse } from "./contact";
import { getRecaptchaToken, preloadRecaptcha } from "./recaptcha";

export type FormStatus = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<ContactField, string>>;
type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const FIELDS: ContactField[] = ["name", "email", "phone", "service", "message"];
const isField = (k: string): k is ContactField => (FIELDS as string[]).includes(k);

/** Characters a field refuses as they are typed or pasted, with the message shown when that happens. */
const BLOCKED: Partial<Record<ContactField, { re: RegExp; message: string }>> = {
  name: { re: new RegExp(HAS_DIGIT.source, "gu"), message: "Your name can't contain numbers." },
  phone: { re: new RegExp(HAS_LETTER.source, "gu"), message: "Your phone number can't contain letters." },
};

/** Validates one field with the shared Zod schema; returns its error message, if any. */
function validateField(name: ContactField, value: string) {
  const result = contactSchema.shape[name].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

/**
 * Client-side validation and submit handling shared by every enquiry form.
 * `invalidNotice` replaces the notice shown when fields fail validation.
 */
export function useContactForm(
  source: ContactInput["source"],
  { invalidNotice = "Please correct the highlighted fields." }: { invalidNotice?: string } = {},
) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const uid = useId();

  const setError = (name: ContactField, message: string | undefined) =>
    setErrors((prev) => (prev[name] === message ? prev : { ...prev, [name]: message }));

  const errorId = (name: ContactField) => `${uid}-${name}-error`;

  /** Props for a field: name, validation handlers and the ARIA links to its error message. */
  function field(name: ContactField) {
    return {
      name,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? errorId(name) : undefined,
      onChange(event: React.ChangeEvent<FieldElement>) {
        const el = event.currentTarget;
        const blocked = BLOCKED[name];
        if (blocked && blocked.re.test(el.value)) {
          blocked.re.lastIndex = 0;
          el.value = el.value.replace(blocked.re, "");
          setError(name, blocked.message);
          return;
        }
        // Once a field shows an error, re-check it as the visitor fixes it.
        if (errors[name] || name === "service") setError(name, validateField(name, el.value));
      },
      onBlur(event: React.FocusEvent<FieldElement>) {
        // Don't nag about empty fields just because someone tabbed through them.
        if (event.currentTarget.value.trim()) setError(name, validateField(name, event.currentTarget.value));
      },
    };
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data: Record<string, string> = {};
    new FormData(form).forEach((value, key) => {
      if (typeof value === "string") data[key] = value;
    });

    const parsed = contactSchema.safeParse({ ...data, source });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (isField(key)) next[key] ??= issue.message;
      }
      if (Object.keys(next).length) {
        setErrors(next);
        setStatus("error");
        setNotice(invalidNotice);
        const first = FIELDS.find((f) => next[f]);
        (form.elements.namedItem(first!) as FieldElement | null)?.focus();
        return;
      }
      // Only the honeypot failed: a bot. Let the server handle it quietly.
    }

    setErrors({});
    setStatus("sending");
    setNotice("Sending your message…");
    try {
      const recaptchaToken = await getRecaptchaToken("contact");
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source, recaptchaToken }),
      });
      const body = (await res.json().catch(() => null)) as ContactResponse | null;
      if (res.ok && body?.ok) {
        setStatus("success");
        setNotice(body.message);
        form.reset();
      } else {
        if (body && !body.ok && body.fieldErrors) {
          setErrors(Object.fromEntries(Object.entries(body.fieldErrors).filter(([k]) => isField(k))) as Errors);
        }
        setStatus("error");
        setNotice(body?.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setNotice("Network error. Please check your connection and try again.");
    }
  }

  return { status, notice, handleSubmit, onFocus: preloadRecaptcha, sending: status === "sending", errors, errorId, field };
}
