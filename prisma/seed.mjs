// Creates the first Administrator (ADMIN) (and a default "Uncategorized" category). Safe to run more than once.
//
// PowerShell:
//   $env:SEED_ADMIN_EMAIL="you@ssasoft.com"; $env:SEED_ADMIN_NAME="Your Name"; $env:SEED_ADMIN_PASSWORD="<12+ chars>"; pnpm db:seed
// Bash:
//   SEED_ADMIN_EMAIL=you@ssasoft.com SEED_ADMIN_NAME="Your Name" SEED_ADMIN_PASSWORD='<12+ chars>' pnpm db:seed
//
// DATABASE_URL is read from .env by Prisma.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
const name = process.env.SEED_ADMIN_NAME?.trim() || "Administrator";
const password = process.env.SEED_ADMIN_PASSWORD ?? "";

const slugify = (s) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "author";

async function main() {
  await db.category.upsert({
    where: { slug: "uncategorized" },
    update: {},
    create: { name: "Uncategorized", slug: "uncategorized" },
  });

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error("Set SEED_ADMIN_EMAIL to a valid email address.");
    process.exitCode = 1;
    return;
  }
  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`User ${email} already exists (role ${existing.role}). Nothing changed.`);
    return;
  }
  if (password.length < 12) {
    console.error("Set SEED_ADMIN_PASSWORD to at least 12 characters.");
    process.exitCode = 1;
    return;
  }

  let slug = slugify(name);
  for (let i = 2; await db.author.findUnique({ where: { slug } }); i++) slug = `${slugify(name)}-${i}`;

  const user = await db.user.create({
    data: {
      email,
      name,
      passwordHash: await bcrypt.hash(password, 12),
      role: "ADMIN",
      passwordChangedAt: new Date(),
      author: { create: { name, slug } },
    },
  });
  await db.auditLog.create({ data: { action: "user.create", entityType: "User", entityId: user.id, changes: { via: "seed", role: "ADMIN" } } });
  console.log(`Created Administrator ${email}. Sign in at /admin/login/`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
