import type { Metadata } from "next";
import { db } from "@/lib/db";
import { requirePageUser } from "@/lib/authz";
import { ROLE_LABEL } from "@/lib/roles";
import { NameForm, PasswordForm } from "./AccountForms";
import PublicProfileForm from "@/components/admin/PublicProfileForm";
import { loadPublicProfile } from "@/lib/authors";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  const me = await requirePageUser();
  const user = await db.user.findUniqueOrThrow({
    where: { id: me.id },
    select: { name: true, email: true, role: true, lastLoginAt: true, passwordChangedAt: true },
  });
  const fmt = (d: Date | null) => (d ? d.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "—");
  return (
    <>
      <h1 className="adm-h1">My account</h1>
      <div className="adm-side-layout">
        <div>
          <NameForm name={user.name} />
          <PublicProfileForm profile={await loadPublicProfile({ id: me.id, name: user.name })} self />
          <PasswordForm email={user.email} />
        </div>
        <aside>
          <section className="adm-box">
            <h2>Sign-in details</h2>
            <dl className="adm-dl">
              <div><dt>Email</dt><dd>{user.email}</dd></div>
              <div><dt>Role</dt><dd>{ROLE_LABEL[user.role]}</dd></div>
              <div><dt>Last sign-in</dt><dd>{fmt(user.lastLoginAt)}</dd></div>
              <div><dt>Password changed</dt><dd>{fmt(user.passwordChangedAt)}</dd></div>
            </dl>
            <p className="adm-muted">To change your email or role, ask an administrator.</p>
          </section>
        </aside>
      </div>
    </>
  );
}
