import type { UserTokenType } from "@prisma/client";

export type UserStatus = "active" | "inactive" | "locked" | "invited" | "invite-expired";

export const STATUS_LABEL: Record<UserStatus, string> = {
  active: "Active",
  inactive: "Inactive",
  locked: "Locked",
  invited: "Invited",
  "invite-expired": "Invite expired",
};

type StatusInput = {
  active: boolean;
  lockedUntil: Date | null;
  lastLoginAt: Date | null;
  passwordChangedAt: Date | null;
  tokens: { type: UserTokenType; expiresAt: Date }[]; // unused tokens only
};

export function userStatus(u: StatusInput, now = new Date()): UserStatus {
  if (!u.active) return "inactive";
  if (u.lockedUntil && u.lockedUntil > now) return "locked";
  if (!u.lastLoginAt && !u.passwordChangedAt) {
    const invites = u.tokens.filter((t) => t.type === "INVITE");
    if (invites.some((t) => t.expiresAt > now)) return "invited";
    if (invites.length) return "invite-expired";
  }
  return "active";
}

/** Prisma `select` for the fields userStatus() needs. */
export const statusSelect = {
  active: true,
  lockedUntil: true,
  lastLoginAt: true,
  passwordChangedAt: true,
  tokens: { where: { usedAt: null }, select: { type: true, expiresAt: true } },
} as const;
