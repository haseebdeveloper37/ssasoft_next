# SSA Soft website (Next.js)

The SSA Soft company website and its admin dashboard, moving off WordPress.

- **Public site:** services, about, careers (job listings and applications), blog, contact
- **Dashboard** (`/admin/`): blog posts and categories, jobs and applications, users
- **Stack:** Next.js 15 · TypeScript · Prisma 6 + MySQL/MariaDB · Auth.js v5 · TipTap editor · Zod

## Local development

You need **Node.js 22**, **pnpm** (`corepack enable`) and **MySQL or MariaDB** (XAMPP's MariaDB works).

1. **Create the database** (phpMyAdmin → SQL):
   ```sql
   CREATE DATABASE ssasoft_next CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. **Install packages:**
   ```bash
   pnpm install
   ```
3. **Configure:** copy `.env.example` to `.env.local` and fill it in. Put the same `DATABASE_URL` in `.env` too, because the Prisma CLI reads only `.env`.
   ```
   DATABASE_URL="mysql://root:@localhost:3306/ssasoft_next"
   AUTH_SECRET="<openssl rand -base64 32>"
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
   SMTP settings are only needed to actually send emails (forms, password resets, invitations).
4. **Create the tables and the first admin:**
   ```bash
   pnpm db:deploy
   SEED_ADMIN_EMAIL="you@example.com" SEED_ADMIN_NAME="Your Name" SEED_ADMIN_PASSWORD="at-least-12-chars" pnpm db:seed
   ```
   In PowerShell, set the variables first: `$env:SEED_ADMIN_EMAIL="..."; $env:SEED_ADMIN_NAME="..."; $env:SEED_ADMIN_PASSWORD="..."; pnpm db:seed`
5. **Run:**
   ```bash
   pnpm dev
   ```
   Site: <http://localhost:3000> · Dashboard: <http://localhost:3000/admin/login/>

Uploaded images go to `uploads/` and resumes to `storage/resumes/` in the project folder. Both are git-ignored.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build` / `pnpm start` | Production build (also regenerates the Prisma client and applies pending migrations) / server |
| `pnpm db:migrate --name <change>` | After editing `prisma/schema.prisma`: create and apply a migration (development only) |
| `pnpm db:deploy` | Apply pending migrations (production, and a fresh local setup) |
| `pnpm db:generate` | Rebuild the Prisma client (stop `pnpm dev` first on Windows, which locks it) |
| `pnpm db:seed` | Create the first Administrator and the "Uncategorized" category |

## Project layout

```
prisma/                 schema.prisma, migrations/, seed.mjs
src/app/                pages and API routes (App Router)
  admin/                dashboard: login, password reset, posts, jobs, applications, users, account
  api/                  contact form, job applications, auth, admin uploads
  blog/ careers/        public blog and careers pages
src/components/         UI components (admin/, blog/, careers/, home-v2/, …)
src/lib/                server and shared logic: auth helpers, uploads, resumes, mailer, forms (Zod)
docs/                   documentation (below)
```

## Documentation

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): putting the site on the live server (for DevOps)
- [docs/database-schema.md](docs/database-schema.md): database models, diagrams, data flows, role permissions (diagrams in your browser: [database-schema.html](docs/database-schema.html))
- [docs/MIGRATION_PLAN.md](docs/MIGRATION_PLAN.md): moving content and URLs from WordPress
