import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import ForgotForm from "./ForgotForm";

export const metadata: Metadata = { title: "Forgot password" };

export default async function ForgotPasswordPage() {
  const session = await auth();
  if (session?.user) redirect("/admin/");
  return (
    <main className="adm-login">
      <div className="adm-login-card">
        <h1>Forgot your password?</h1>
        <ForgotForm />
      </div>
    </main>
  );
}
