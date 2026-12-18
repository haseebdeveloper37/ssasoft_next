import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { CHALLENGE_COOKIE, maskEmail, pendingChallengeUser, twoFactorEnabled } from "@/lib/login";
import LoginForm from "./LoginForm";
import type { LoginState } from "./actions";

export const metadata: Metadata = { title: "Sign in" };

const NOTICES: Record<string, string> = {
  updated: "Your password has been saved. Sign in with your new password.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ password?: string }> }) {
  const session = await auth();
  if (session?.user) redirect("/admin/");
  const { password } = await searchParams;
  const notice = password ? NOTICES[password] : undefined;

  // A code was already emailed and is still valid (e.g. the page was reloaded while checking email): stay on that step.
  let initial: LoginState = {};
  const challenge = twoFactorEnabled() ? (await cookies()).get(CHALLENGE_COOKIE)?.value : undefined;
  const waiting = challenge ? await pendingChallengeUser(challenge) : null;
  if (waiting) initial = { step: "code", sentTo: maskEmail(waiting.email) };

  return (
    <main className="adm-login">
      <div className="adm-login-card">
        <h1>SSA Soft Admin</h1>
        {notice && !waiting && <p className="adm-ok adm-login-intro" role="status">{notice}</p>}
        <LoginForm initial={initial} />
        <p className="adm-login-alt"><Link href="/admin/forgot-password/">Forgot your password?</Link></p>
      </div>
    </main>
  );
}
