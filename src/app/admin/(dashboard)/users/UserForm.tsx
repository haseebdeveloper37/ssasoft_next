"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { Role } from "@prisma/client";
import { MIN_PASSWORD_LENGTH } from "@/lib/roles";
import { createUser, updateUser, type UserActionState } from "./actions";
import { CopyLink, PasswordInput } from "./fields";

type RoleOption = { value: Role; label: string; description: string };

type Props =
  | { mode: "create"; roles: RoleOption[] }
  | {
      mode: "edit";
      roles: RoleOption[];
      user: { id: string; name: string; email: string; role: Role; active: boolean };
      /** Editing your own account: role and active status are locked. */
      isSelf: boolean;
    };

export default function UserForm(props: Props) {
  const edit = props.mode === "edit" ? props : null;
  const [state, action, pending] = useActionState<UserActionState, FormData>(edit ? updateUser : createUser, {});
  const [setup, setSetup] = useState<"invite" | "password">("invite");
  const fe = state.fieldErrors ?? {};
  const err = (k: string) => fe[k] && <p className="adm-field-error">{fe[k]}</p>;

  // After creating a user whose invitation email failed: show the link to hand over manually.
  if (state.createdId && state.link) {
    return (
      <div className="adm-box adm-stack">
        <h2>User added</h2>
        <p className="adm-ok">{state.ok}</p>
        <p>Copy this invitation link and send it to them yourself. It expires in {state.link.expires} and works once.</p>
        <CopyLink url={state.link.url} />
        <p><Link className="adm-btn adm-btn-primary" href={`/admin/users/${state.createdId}/`}>Go to the user</Link></p>
      </div>
    );
  }

  return (
    <form action={action} className="adm-box">
      <h2>{edit ? "Profile" : "New user"}</h2>
      {edit && <input type="hidden" name="id" value={edit.user.id} />}

      <div className="adm-grid-2">
        <label>Name
          <input name="name" required maxLength={191} defaultValue={edit?.user.name} className={fe.name ? "is-invalid" : ""} autoComplete="off" />
          {err("name")}
        </label>
        <label>Email (used to sign in)
          <input name="email" type="email" required maxLength={254} defaultValue={edit?.user.email} className={fe.email ? "is-invalid" : ""} autoComplete="off" />
          {err("email")}
        </label>
      </div>

      <fieldset className="adm-fieldset">
        <legend>Role</legend>
        {edit?.isSelf && <p className="adm-muted">You can&apos;t change your own role.</p>}
        {props.roles.map((r) => (
          <label key={r.value} className="adm-radio">
            <input type="radio" name="role" value={r.value} defaultChecked={(edit?.user.role ?? "AUTHOR") === r.value} disabled={edit?.isSelf} required />
            <span><strong>{r.label}</strong> <span className="adm-muted">— {r.description}</span></span>
          </label>
        ))}
        {err("role")}
      </fieldset>

      {edit && (
        <label className="adm-check">
          <input type="checkbox" name="active" defaultChecked={edit.user.active} disabled={edit.isSelf} />
          Account active <small>(inactive users can&apos;t sign in; their content stays)</small>
        </label>
      )}
      {/* Disabled inputs aren't submitted: send the unchanged values for your own account. */}
      {edit?.isSelf && <><input type="hidden" name="role" value={edit.user.role} /><input type="hidden" name="active" value="on" /></>}

      {!edit && (
        <fieldset className="adm-fieldset">
          <legend>Password</legend>
          <label className="adm-radio">
            <input type="radio" name="setup" value="invite" checked={setup === "invite"} onChange={() => setSetup("invite")} />
            <span><strong>Email an invitation</strong> <span className="adm-muted">— they choose their own password (link valid 7 days)</span></span>
          </label>
          <label className="adm-radio">
            <input type="radio" name="setup" value="password" checked={setup === "password"} onChange={() => setSetup("password")} />
            <span><strong>Set a password now</strong> <span className="adm-muted">— you give it to them securely</span></span>
          </label>
          {setup === "password" && (
            <label>Password <small>(at least {MIN_PASSWORD_LENGTH} characters)</small>
              <PasswordInput invalid={Boolean(fe.password)} />
              {err("password")}
            </label>
          )}
        </fieldset>
      )}

      <div className="adm-row">
        <button className="adm-btn adm-btn-primary" disabled={pending}>
          {pending ? "Saving…" : edit ? "Save changes" : setup === "invite" ? "Add user & send invitation" : "Add user"}
        </button>
        {!edit && <Link className="adm-link" href="/admin/users/">Cancel</Link>}
      </div>
      {state.error && <p className="adm-field-error" role="alert">{state.error}</p>}
      {state.ok && <p className="adm-ok" role="status">{state.ok}</p>}
    </form>
  );
}
