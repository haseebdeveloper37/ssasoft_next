"use client";

import { useState } from "react";
import { MIN_PASSWORD_LENGTH } from "@/lib/roles";
import PasswordField from "@/components/admin/PasswordField";

/** A strong random password (no look-alike characters), made in the browser. */
function generatePassword(length = 16) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%*-_";
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join("");
}

export function PasswordInput({ name = "password", invalid }: { name?: string; invalid?: boolean }) {
  const [value, setValue] = useState("");
  const [shown, setShown] = useState(false);
  return (
    <span className="adm-row adm-pw-row">
      <PasswordField name={name} value={value} onChange={(e) => setValue(e.target.value)} shown={shown} onShownChange={setShown}
        required minLength={MIN_PASSWORD_LENGTH} maxLength={72} autoComplete="new-password" className={invalid ? "is-invalid" : ""} />
      <button type="button" className="adm-btn" onClick={() => { setValue(generatePassword()); setShown(true); }}>Generate</button>
    </span>
  );
}

export function CopyLink({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <span className="adm-copy">
      <input readOnly value={url} aria-label="One-time link" onFocus={(e) => e.currentTarget.select()} />
      <button type="button" className="adm-btn" onClick={async () => { await navigator.clipboard.writeText(url); setCopied(true); }}>
        {copied ? "Copied" : "Copy"}
      </button>
    </span>
  );
}
