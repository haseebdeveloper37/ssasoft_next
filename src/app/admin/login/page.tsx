import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

const NOTICES: Record<string, string> = {
  updated: "Your password has been saved. Sign in with your new password.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ password?: string }> }) {
  const session = await auth();
  if (session?.user) redirect("/admin/");
  const { password } = await searchParams;
  const notice = password ? NOTICES[password] : undefined;
  return (
    <main className="adm-login">
      <div className="adm-login-card">
        <h1>SSA Soft Admin</h1>
        {notice && <p className="adm-ok adm-login-intro" role="status">{notice}</p>}
        <LoginForm />
        <p className="adm-login-alt"><Link href="/admin/forgot-password/">Forgot your password?</Link></p>
      </div>
    </main>
  );
}
