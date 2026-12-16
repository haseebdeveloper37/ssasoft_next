import type { Metadata } from "next";
import Link from "next/link";
import { findUsableToken } from "@/lib/passwords";
import ResetForm from "./ResetForm";

// The token is in the URL: never send it to other sites as a Referer.
export const metadata: Metadata = { title: "Choose a new password", referrer: "no-referrer" };
export const dynamic = "force-dynamic";

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token = "" } = await searchParams;
  const found = await findUsableToken(token);
  const invite = found?.type === "INVITE";

  return (
    <main className="adm-login">
      <div className="adm-login-card">
        <h1>{invite ? "Set your password" : "Choose a new password"}</h1>
        {found ? (
          <>
            <p className="adm-muted adm-login-intro">
              {invite ? <>Welcome, {found.user.name}! </> : null}
              Account: <strong>{found.user.email}</strong>
            </p>
            <ResetForm token={token} email={found.user.email} submitLabel={invite ? "Set password" : "Save new password"} />
          </>
        ) : (
          <div className="adm-login-form">
            <p>This link has expired or was already used.</p>
            <p className="adm-muted">Password reset links work once and expire after 1 hour; invitation links after 7 days.</p>
            <p><Link href="/admin/forgot-password/">Request a new link</Link> · <Link href="/admin/login/">Sign in</Link></p>
          </div>
        )}
      </div>
    </main>
  );
}
