# SSA Soft website: deployment guide

How to run the SSA Soft website (Next.js) on the live server. Written for the person setting up and maintaining the server.

**In short:** one Node.js process behind Nginx (or another reverse proxy) with HTTPS, a MySQL/MariaDB database, and two folders on a persistent disk for uploaded images and resumes.

---

## 1. What the app is

| | |
|---|---|
| Framework | Next.js 15 (App Router), run with `next start` (a long-running Node.js server, not a static export) |
| Language / runtime | TypeScript on **Node.js 22 LTS** (18.18+ works; 22 is what it is developed on) |
| Package manager | **pnpm** (`pnpm-lock.yaml`). Don't use npm or yarn. |
| Database | **MySQL 8** or **MariaDB 10.4+**, accessed with Prisma 6 |
| Auth | Auth.js v5, email + password, sessions in an encrypted cookie (no session table) |
| Email | Any SMTP server. Production plan: **Brevo** |
| Files | Written to the server's disk: blog images (public) and candidate resumes (private) |
| Port | 3000 by default (`next start -p <port>` to change) |

The public website and the admin dashboard (`/admin/`) are the same app and the same process.

### Hosting requirements

- **One server (VPS) or one container with persistent volumes.** The app saves uploads to local disk and keeps its rate limits in memory.
- **Not suitable as-is:** Vercel/Netlify/serverless (read-only, temporary disk), or several app instances behind a load balancer (each would have its own files and limits). Moving files to S3/R2 would make that possible; it needs a code change.

---

## 2. Server preparation

1. Install **Node.js 22 LTS** and **pnpm**:
   ```bash
   corepack enable && corepack prepare pnpm@latest --activate
   ```
2. Install **MySQL 8** or **MariaDB 10.4+**, or use a managed one.
3. Install **Nginx** (or the host's proxy) and get an **HTTPS certificate** (e.g. Let's Encrypt).
4. Create a system user to run the app (e.g. `ssasoft`). Don't run it as root.

---

## 3. Database

Create the database with **utf8mb4** (emoji and every language in names, posts and resumes):

```sql
CREATE DATABASE ssasoft CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'ssasoft'@'localhost' IDENTIFIED BY '<strong password>';
GRANT ALL PRIVILEGES ON ssasoft.* TO 'ssasoft'@'localhost';
FLUSH PRIVILEGES;
```

- The app user needs full rights **on this database only**. Migrations create and alter tables.
- Keep the database **private**: `localhost` or a private network. If it must be remote, allow only the app server's IP and use TLS.
- Tables are created by migrations (step 6). Never create or change them by hand.

---

## 4. Persistent folders (uploads and resumes)

| Folder | Contents | Served how |
|---|---|---|
| Uploads | Blog featured images and images in post content | **Automatically by the app** at `https://<domain>/uploads/...`, with one-year cache headers. No proxy rule needed. |
| Resumes | Candidates' CVs (PDF/DOC/DOCX) | **Never publicly.** No URL exists. Admin and HR users download them through the dashboard; each download is logged. |

By default these are `uploads/` and `storage/resumes/` **inside the app folder. Don't keep them there in production.** A deploy that replaces the app folder would delete every image and resume. Put them on a permanent path and point the app at it:

```bash
sudo mkdir -p /var/lib/ssasoft/uploads /var/lib/ssasoft/resumes
sudo chown -R ssasoft:ssasoft /var/lib/ssasoft
sudo chmod 750 /var/lib/ssasoft/resumes
```

```
UPLOAD_DIR=/var/lib/ssasoft/uploads
RESUME_DIR=/var/lib/ssasoft/resumes
```

- Docker: mount both as **named volumes**.
- **Never expose the resumes folder through the web server.** Don't set a document root to the app or data folder, and don't add a `location` for it.
- Upload limits: **1 MB** per image and per resume (set in `src/lib/upload-limits.ts`).

---

## 5. Environment variables

**Start from the template:** `cp .env.example .env`, then fill in every value marked REQUIRED. The template explains each one with live-server examples. Keep `.env` in the app folder with permissions `600`, owned by the app user, or enter the same variables in the host's environment settings. **Never commit real values.**

### Required

| Variable | Example | Notes |
|---|---|---|
| `DATABASE_URL` | `mysql://ssasoft:PASSWORD@localhost:3306/ssasoft` | URL-encode special characters in the password (`@` → `%40`, `#` → `%23`, `!` → `%21`) |
| `AUTH_SECRET` | *(random)* | Signs and encrypts login sessions. Generate **on the server**: `openssl rand -base64 32`. Changing it signs everyone out. Never reuse the development value. |
| `AUTH_TRUST_HOST` | `true` | Required by Auth.js when running behind a proxy outside Vercel |
| `ADMIN_LOGIN_2FA` | *(leave empty)* | Dashboard sign-in emails a 6-digit code after the password. Empty = on in production, off in `pnpm dev`. `off` turns it off (not recommended). **Needs working SMTP**, or no one can sign in. |
| `NEXT_PUBLIC_SITE_URL` | `https://ssasoft.com` | **Read at build time.** Must be set before `pnpm build`. Used for canonical URLs, sitemap, structured data and links in emails. No trailing slash. |
| `UPLOAD_DIR` | `/var/lib/ssasoft/uploads` | See §4 |
| `RESUME_DIR` | `/var/lib/ssasoft/resumes` | See §4 |

### Email (SMTP)

| Variable | Brevo value | Notes |
|---|---|---|
| `SMTP_HOST` | `smtp-relay.brevo.com` | |
| `SMTP_PORT` | `587` | 587 = STARTTLS, 465 = SSL |
| `SMTP_USER` | Brevo SMTP login | Brevo → SMTP & API → SMTP |
| `SMTP_PASS` | Brevo SMTP key | |
| `SMTP_FROM` | `SSA Soft <no-reply@ssasoft.com>` | Must be a sender/domain **verified in Brevo** |
| `CONTACT_TO_EMAIL` | `info@ssasoft.com` | Inbox for contact-form leads and job-application alerts. Defaults to `SMTP_FROM`. |
| `SMTP_SECURE` | *(leave empty)* | Only to override the TLS mode |

Email is sent for: contact forms, job-application alerts and candidate confirmations, dashboard sign-in codes, password-reset links, and new-user invitations.

**Deliverability:** authenticate the sending domain in Brevo. Add the **SPF**, **DKIM** and **DMARC** DNS records Brevo shows for `ssasoft.com`. Without them, mail lands in spam or is rejected. Test sending once the records are live.

### Cookie consent and analytics

Both are **read at build time**: set them before `pnpm build`, and rebuild after changing them.

| Variable | Value | Notes |
|---|---|---|
| `NEXT_PUBLIC_COOKIEYES_SCRIPT_URL` | `https://cdn-cookieyes.com/client_data/a3c48ff4cc00db6eea9e4e3fe66b9223/script.js` | CookieYes consent banner. It only appears on `ssasoft.com` (the domain registered in CookieYes), not on `localhost`. Empty = no banner. |
| `NEXT_PUBLIC_GTM_ID` | `GTM-WKM3R4BC` | Google Tag Manager. GA4 is configured **inside** the container, so there is no separate GA4 setting. Loads with Google Consent Mode v2 defaults (everything denied until the visitor accepts in the banner). Empty = no GTM. |

### Only for creating the first admin (§7)

`SEED_ADMIN_EMAIL`, `SEED_ADMIN_NAME`, `SEED_ADMIN_PASSWORD`: set them for the one seed command, not permanently.

---

## 6. First deployment

```bash
# as the app user, in the app folder (e.g. /var/www/ssasoft)
git clone <repo> . # or copy the release; do NOT copy node_modules from a Windows/Mac machine
pnpm install --frozen-lockfile
pnpm db:generate   # builds the Prisma client for THIS server's OS
pnpm db:deploy     # applies all migrations in prisma/migrations (never use db:migrate in production)
pnpm build         # needs DATABASE_URL and NEXT_PUBLIC_SITE_URL set, and the database reachable
pnpm start         # or via the process manager below
```

Notes:

- **Install on the server itself.** Prisma and `sharp` (image processing) download binaries for the OS they're installed on. If the build runs in CI or Docker, run `pnpm install` and `pnpm db:generate` on the same OS and CPU type as production. On Alpine images, install `openssl` for Prisma.
- **The build talks to the database.** It pre-renders the blog home and the sitemap. If the database is unreachable the build still finishes, but the sitemap misses blog entries until the next rebuild.
- `.next/` must be writable by the app user at runtime (page cache).

### Keep it running (systemd example)

`/etc/systemd/system/ssasoft.service`:

```ini
[Unit]
Description=SSA Soft website (Next.js)
After=network.target mysql.service

[Service]
User=ssasoft
WorkingDirectory=/var/www/ssasoft
EnvironmentFile=/var/www/ssasoft/.env
Environment=NODE_ENV=production
ExecStart=/usr/bin/env pnpm start -p 3000
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now ssasoft
journalctl -u ssasoft -f   # logs
```

PM2 works just as well (`pm2 start "pnpm start -p 3000" --name ssasoft`).

---

## 7. First admin account

The database starts with no users. Create the first **Administrator** once:

```bash
SEED_ADMIN_EMAIL="admin@ssasoft.com" SEED_ADMIN_NAME="Full Name" SEED_ADMIN_PASSWORD="at-least-12-characters" pnpm db:seed
```

- This also creates the default "Uncategorized" blog category.
- It's safe to run twice; an existing account isn't overwritten.
- Then sign in at `https://<domain>/admin/login/`, change the password under **My account**, and add other users from **Users → Add New User**.

Roles: **Administrator** (everything, including users), **Editor** (all blog posts), **Author** (own posts), **HR** (jobs and applications).

---

## 8. Reverse proxy (Nginx)

```nginx
server {
    listen 443 ssl http2;
    server_name ssasoft.com;
    # ssl_certificate / ssl_certificate_key ...

    # 1 MB uploads + the rest of the form
    client_max_body_size 2m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host              $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host  $host;
        # Overwrite (don't append) so visitors can't fake their IP:
        # rate limits and the audit log use the first address in this header.
        proxy_set_header X-Forwarded-For   $remote_addr;
        proxy_set_header X-Real-IP         $remote_addr;
    }
}

server {   # www and http → https://ssasoft.com
    listen 80;
    listen 443 ssl http2;
    server_name ssasoft.com www.ssasoft.com;
    return 301 https://ssasoft.com$request_uri;
}
```

- Don't set a `root` pointing to the app or data folders.
- If Cloudflare or another CDN sits in front, set `X-Forwarded-For` from the CDN's real-IP header (e.g. `CF-Connecting-IP`) instead of `$remote_addr`. Don't cache `/admin/*` or `/api/*` at the CDN.
- **Optional:** Nginx can serve `/uploads/` straight from `UPLOAD_DIR` for a little extra speed. It isn't needed; the app already sends long cache headers.

---

## 9. Updating to a new version

```bash
cd /var/www/ssasoft
git pull                              # or unpack the new release
pnpm install --frozen-lockfile
pnpm db:generate
pnpm db:deploy                        # applies new migrations, if any
pnpm build
sudo systemctl restart ssasoft
```

- `pnpm build` also runs `prisma generate` and `prisma migrate deploy`, so hosts that only run the build command (e.g. Hostinger) apply new migrations on each deploy.
- **Back up the database before deploying** when a release contains new migrations (new folders in `prisma/migrations/`).
- `UPLOAD_DIR` and `RESUME_DIR` live outside the app folder, so files are untouched by updates.
- Logged-in users stay signed in across restarts, as long as `AUTH_SECRET` doesn't change.

---

## 10. Backups

Back up all three together, daily, and keep copies off the server:

| What | How |
|---|---|
| Database | `mysqldump --single-transaction --routines --default-character-set=utf8mb4 ssasoft > ssasoft-$(date +%F).sql` |
| Uploads | Copy `UPLOAD_DIR` (rsync / snapshot) |
| Resumes | Copy `RESUME_DIR`. **This is personal data:** encrypt the backup and restrict access. |

A database backup without the folders restores posts pointing to missing images and applications without resumes. **Test a restore** once before launch.

---

## 11. Security checklist

- [ ] HTTPS only; HTTP redirects to HTTPS
- [ ] `AUTH_SECRET` generated on the server, unique to production
- [ ] Database password unique to production; database not reachable from the internet
- [ ] `.env` is `600` and owned by the app user; never in git
- [ ] App runs as a non-root user
- [ ] `RESUME_DIR` not reachable over HTTP (try `https://<domain>/storage/` and the folder name; expect 404)
- [ ] `X-Forwarded-For` overwritten by the proxy (§8)
- [ ] Backups encrypted (they contain resumes and personal data)
- [ ] Old development secrets (Supabase key, any reused mailbox passwords) rotated

Built in:

- Login lockout after 5 failed attempts (15 min)
- Rate limits on the contact, job-application, forgot-password and reset forms
- `/admin/` is `noindex` and blocked in `robots.txt`
- Every admin action is recorded in the audit log

---

## 12. After deploying: smoke test

- [ ] `https://<domain>/` loads; view source shows `https://ssasoft.com/...` canonical URLs (not `localhost`)
- [ ] `https://<domain>/sitemap.xml` and `/robots.txt` load
- [ ] Sign in at `/admin/login/`: after the password, a 6-digit code arrives by email (check spam) and signs you in
- [ ] Upload a blog featured image (under 1 MB); it appears at `/uploads/YYYY/MM/...`
- [ ] Publish a test post; it shows on `/blog/`
- [ ] Send the contact form; the lead arrives at `CONTACT_TO_EMAIL` (check spam, and Brevo's logs)
- [ ] Apply to a test job with a small PDF; the application and resume appear in the dashboard, and the resume downloads
- [ ] "Forgot your password?" sends an email with a working link
- [ ] Restart the service; uploads and resumes are still there
- [ ] Delete the test post, job and application

---

## 13. Known limits and open items before go-live

- **Single instance only** (§1): files on local disk and in-memory rate limits.
- **WordPress cutover:** old-URL redirects, content import and the URL audit are tracked in `docs/MIGRATION_PLAN.md`. Don't switch DNS until that checklist is signed off.
- **Scheduled blog posts** go live on the first page view after their publish time. No cron job is needed.

## 14. Troubleshooting

| Symptom | Likely cause |
|---|---|
| Canonicals or emails link to `localhost` | `NEXT_PUBLIC_SITE_URL` wasn't set **at build time**. Set it and rebuild. |
| Sign-in fails with an `UntrustedHost` error in logs | `AUTH_TRUST_HOST=true` missing |
| Everyone was signed out | `AUTH_SECRET` changed |
| `PrismaClientInitializationError` / wrong platform binary | `node_modules` built on another OS. Run `pnpm install` and `pnpm db:generate` on the server. |
| Images or resumes vanished after a deploy | `UPLOAD_DIR` / `RESUME_DIR` not set to a persistent path |
| Upload fails with "413 Request Entity Too Large" | Raise Nginx `client_max_body_size` (§8) |
| Emails not arriving | Wrong SMTP values, or the sender domain isn't authenticated (SPF/DKIM). Check the app logs (`[contact]`, `[apply]`, `[forgot-password]`) and Brevo's logs. |
| "Too many requests" for everyone | The proxy isn't sending each visitor's IP (§8), so all visitors share one limit |
