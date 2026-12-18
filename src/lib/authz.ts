import "server-only";
import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import { auth } from "@/auth";

// Role groups, matching the permission matrix in docs/database-schema.md §6.
export const BLOG_ROLES: Role[] = ["ADMIN", "EDITOR", "AUTHOR"];
/** Roles that may edit any post, manage categories and choose a post's author. */
export const BLOG_MANAGER_ROLES: Role[] = ["ADMIN", "EDITOR"];
export const MEDIA_ROLES: Role[] = ["ADMIN", "EDITOR", "AUTHOR", "HR"];
/** Case studies (create, edit, publish, trash, delete). */
export const CASE_STUDY_ROLES: Role[] = ["ADMIN", "EDITOR", "AUTHOR"];
/** Jobs and applications (incl. resume downloads). */
export const HR_ROLES: Role[] = ["ADMIN", "HR"];
/** Only these may permanently delete an application (personal-data removal requests). */
export const APPLICATION_DELETE_ROLES: Role[] = ["ADMIN"];
/** Form submissions (enquiries, newsletter sign-ups): view, follow up, export, delete. They hold visitors' contact details. */
export const SUBMISSION_ROLES: Role[] = ["ADMIN", "EDITOR", "AUTHOR"];
/** User management. */
export const USER_ADMIN_ROLES: Role[] = ["ADMIN"];

export type SessionUser = { id: string; role: Role; name?: string | null; email?: string | null };

export class ForbiddenError extends Error {
  constructor(message = "You don't have permission to do that.") {
    super(message);
  }
}

/** For pages: send signed-out users to the login page and others without access to the dashboard home. */
export async function requirePageUser(roles?: Role[]): Promise<SessionUser> {
  const session = await auth();
  if (!session?.user?.id) redirect("/admin/login/");
  if (roles && !roles.includes(session.user.role)) redirect("/admin/?denied=1");
  return session.user;
}

/** For server actions and route handlers: never trust the UI; check again on the server. */
export async function requireUser(roles?: Role[]): Promise<SessionUser> {
  const session = await auth();
  if (!session?.user?.id) throw new ForbiddenError("Your session has expired. Please sign in again.");
  if (roles && !roles.includes(session.user.role)) throw new ForbiddenError();
  return session.user;
}

export const isBlogManager = (role: Role) => BLOG_MANAGER_ROLES.includes(role);
