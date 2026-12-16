"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  try {
    await signIn("credentials", {
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      redirectTo: "/admin/",
    });
    return {};
  } catch (err) {
    // signIn() redirects by throwing; that must be re-thrown, not treated as a failure.
    if (err instanceof AuthError) {
      const code = (err as AuthError & { code?: string }).code;
      if (code === "locked") return { error: "Too many failed attempts. Try again in 15 minutes." };
      return { error: "Incorrect email or password." };
    }
    throw err;
  }
}

export async function logout() {
  await signOut({ redirectTo: "/admin/login/" });
}
