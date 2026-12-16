import "server-only";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import type { Role } from "@prisma/client";
import { db } from "@/lib/db";

const MAX_FAILED_LOGINS = 5;
const LOCK_MINUTES = 15;
let dummyHash: string | undefined;

class AccountLocked extends CredentialsSignin {
  code = "locked";
}

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(200),
});

// Auth.js v5 with email + password. The Credentials provider only supports JWT sessions,
// so there is no session table: the signed, encrypted cookie holds { uid, role, sv }.
export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 }, // 12 hours
  pages: { signIn: "/admin/login/" },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(raw) {
        const parsed = credentialsSchema.safeParse(raw);
        if (!parsed.success) return null;
        const { email, password } = parsed.data;

        const user = await db.user.findUnique({ where: { email } });
        if (!user || !user.active) {
          // Spend the same time as a real check so response timing doesn't reveal which emails exist.
          dummyHash ??= await bcrypt.hash("not-a-real-password", 12);
          await bcrypt.compare(password, dummyHash);
          return null;
        }
        if (user.lockedUntil && user.lockedUntil > new Date()) throw new AccountLocked();

        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
          const failed = user.failedLoginCount + 1;
          await db.user.update({
            where: { id: user.id },
            data: {
              failedLoginCount: failed >= MAX_FAILED_LOGINS ? 0 : failed,
              lockedUntil: failed >= MAX_FAILED_LOGINS ? new Date(Date.now() + LOCK_MINUTES * 60_000) : null,
            },
          });
          await db.auditLog.create({
            data: { actorId: user.id, action: "auth.login_failed", entityType: "User", entityId: user.id },
          });
          return null;
        }

        await db.user.update({
          where: { id: user.id },
          data: { failedLoginCount: 0, lockedUntil: null, lastLoginAt: new Date() },
        });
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
