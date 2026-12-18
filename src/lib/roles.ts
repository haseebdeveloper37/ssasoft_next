import type { Role } from "@prisma/client";

// Client-safe role metadata (labels, descriptions). Permission checks live in src/lib/authz.ts.

export const ROLES: { value: Role; label: string; description: string }[] = [
  { value: "ADMIN", label: "Administrator", description: "Full access to everything, including managing users." },
  { value: "EDITOR", label: "Editor", description: "All blog posts and categories, case studies, and form submissions." },
  { value: "AUTHOR", label: "Author", description: "Writes and publishes their own blog posts; case studies and form submissions." },
  { value: "HR", label: "HR", description: "Jobs and candidate applications." },
];

export const ROLE_LABEL: Record<Role, string> = Object.fromEntries(ROLES.map((r) => [r.value, r.label])) as Record<Role, string>;

export const MIN_PASSWORD_LENGTH = 12;
