import "server-only";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import type { Role } from "@prisma/client";
import { db } from "@/lib/db";
import { checkPassword, markSignedIn, twoFactorEnabled, verifyCode } from "@/lib/login";

class AccountLocked extends CredentialsSignin {
  code = "locked";
}
class WrongCode extends CredentialsSignin {
  code = "wrong_code";
}
class CodeExpired extends CredentialsSignin {
  code = "code_expired";
}
class TooManyCodes extends CredentialsSignin {
  code = "too_many_codes";
}

const passwordSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(200),
});
const codeSchema = z.object({
  challenge: z.string().min(1).max(100),
  code: z.string().min(1).max(20),
});

// Auth.js v5 with email + password, plus an emailed 6-digit code when two-factor sign-in is on
// (src/lib/login.ts: on in production unless ADMIN_LOGIN_2FA=off). The Credentials provider only supports
// JWT sessions, so there is no session table: the signed, encrypted cookie holds { uid, role, sv }.
export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 }, // 12 hours
  pages: { signIn: "/admin/login/" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {}, challenge: {}, code: {} },
      async authorize(raw) {
        let userId: string;
        if (twoFactorEnabled()) {
          // Two-factor: only a correct emailed code signs in. The password was checked when the code was sent
          // (src/app/admin/login/actions.ts); email + password alone are refused here, including when posted
          // straight to /api/auth/callback/credentials.
          const parsed = codeSchema.safeParse(raw);
          if (!parsed.success) return null;
          const result = await verifyCode(parsed.data.challenge, parsed.data.code);
          if (result.status === "wrong") throw new WrongCode();
          if (result.status === "too_many") throw new TooManyCodes();
          if (result.status === "expired") throw new CodeExpired();
          userId = result.userId;
        } else {
          const parsed = passwordSchema.safeParse(raw);
          if (!parsed.success) return null;
          const result = await checkPassword(parsed.data.email, parsed.data.password);
          if (result.status === "locked") throw new AccountLocked();
          if (result.status !== "ok") return null;
          userId = result.user.id;
        }

        const user = await markSignedIn(userId);
        if (!user.active) return null;
        return { id: user.id, name: user.name, email: user.email, role: user.role, sessionVersion: user.sessionVersion };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.uid = user.id as string;
        token.role = user.role;
        token.sv = user.sessionVersion;
        return token;
      }
      const uid = typeof token.uid === "string" ? token.uid : null;
      if (!uid) return null;
      // Re-check on every request: a disabled user, a role change or a bumped sessionVersion
      // takes effect immediately instead of when the cookie expires.
      const current = await db.user.findUnique({
        where: { id: uid },
        select: { active: true, role: true, sessionVersion: true, name: true },
      });
      if (!current || !current.active || current.sessionVersion !== token.sv) return null;
      token.role = current.role;
      token.name = current.name;
      return token;
    },
    session({ session, token }) {
      session.user.id = token.uid as string;
      session.user.role = token.role as Role;
      return session;
    },
  },
});
