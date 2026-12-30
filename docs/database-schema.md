# SSA Soft — Database Schema

> **Source of truth:** [`prisma/schema.prisma`](../prisma/schema.prisma)
> **Prisma:** `prisma` / `@prisma/client` **6.19.3** (package.json range `^6.0.0`), generator `prisma-client-js`
> **Provider:** `mysql`. Targets MySQL 8 and MariaDB 10.4+ (local: XAMPP MariaDB 10.4.32).
> **Migrations:** `20261215091744_init` (baseline), `20261215105848_remove_departments`.
> **Last schema change:** 2026-12-15. Switched from PostgreSQL to MySQL/MariaDB and applied the decisions in §7.

A browser-viewable version of the diagrams is in [`database-schema.html`](database-schema.html). Open it directly; it loads Mermaid from jsDelivr.

---

## Contents

1. [Overview diagram](#1-overview-diagram)
2. [Module diagrams](#2-module-diagrams)
3. [Enums](#3-enums)
4. [Models in detail](#4-models-in-detail)
5. [How data flows](#5-how-data-flows)
6. [Role → module permission matrix](#6-role--module-permission-matrix)
7. [Decisions & changes from the original schema](#7-decisions--changes-from-the-original-schema)
8. [MySQL / MariaDB notes](#8-mysql--mariadb-notes)

### How to read the diagrams

| Symbol | Meaning |
|---|---|
| `\|\|` | exactly one |
| `\|o` | zero or one |
| `o{` | zero or more |
| `}o--o{` | many-to-many (Prisma *implicit* join table) |
| `PK` / `FK` / `UK` | primary key / foreign key / unique |

The marker next to an entity tells you **how many of that entity** sit on that side of the relationship. Example: `Author ||--o{ Post` means every Post has exactly one Author, and an Author has zero or more Posts.

### Table naming

Every model maps to a lowercase snake_case table (`Post` → `posts`, `CaseStudy` → `case_studies`). MySQL on Windows lowercases table names, while MySQL on Linux treats them as case-sensitive. With lowercase names, a database dumped from XAMPP imports unchanged on a Linux server. In code you always use the model names (`prisma.post`, `prisma.caseStudy`).

---

## 1. Overview diagram

The diagram shows all 18 models and every relationship, with key fields only. The module diagrams in §2 show all fields.

```mermaid
erDiagram
    User |o--o| Author : "linked to"
    User ||--o{ UserToken : "has"
    User |o--o{ AuditLog : "performed"
    User |o--o{ PostRevision : "saved"
    User |o--o{ Media : "uploaded"
    User |o--o{ Job : "created"
    User |o--o{ CaseStudy : "created"
    Author ||--o{ Post : "writes"
    Post ||--o{ PostRevision : "has history"
    Post }o--o{ Category : "filed under"
    Post }o--o{ Tag : "tagged with"
    Category |o--o{ Category : "parent of"
    Post |o--o| Seo : "has SEO"
    Job |o--o| Seo : "has SEO"
    CaseStudy |o--o| Seo : "has SEO"
    Job ||--o{ Application : "receives"
    Industry |o--o{ CaseStudy : "classifies"
    CaseStudy }o--o{ Service : "delivered"
    Media |o--o{ Post : "featured image"
    Media |o--o{ Author : "avatar"
    Media |o--o{ CaseStudy : "featured image / logo"
    Media |o--o{ Seo : "OG / Twitter image"

    User {
        String id PK
        String email UK
        Role role
    }
    UserToken {
        String id PK
        String userId FK
        String tokenHash UK
    }
    AuditLog {
        String id PK
        String actorId FK "nullable"
        String entityType
        String entityId
    }
    Author {
        String id PK
        String userId FK, UK "nullable"
        String slug UK
        String avatarId FK "nullable"
    }
    Post {
        String id PK
        String slug UK
        String authorId FK
        String featuredImageId FK "nullable"
        ContentStatus status
    }
    PostRevision {
        String id PK
        String postId FK
        String savedById FK "nullable"
    }
    Category {
        String id PK
        String slug UK
        String parentId FK "nullable"
    }
    Tag {
        String id PK
        String slug UK
    }
    CaseStudy {
        String id PK
        String slug UK
        String industryId FK "nullable"
        ContentStatus status
    }
    Industry {
        String id PK
        String slug UK
    }
    Service {
        String id PK
        String slug UK
    }
    Job {
        String id PK
        String slug UK
        JobStatus status
    }
    Application {
        String id PK
        String jobId FK
        ApplicationStatus status
    }
    Media {
        String id PK
        String url
    }
    Seo {
        String id PK
        String postId FK, UK "nullable"
        String jobId FK, UK "nullable"
        String caseStudyId FK, UK "nullable"
    }
    Redirect {
        String id PK
        String fromPath UK
    }
```

**Implicit join tables.** These are created by Prisma and are not models:

| Table | Links |
|---|---|
| `_post_categories` | Post ↔ Category |
| `_post_tags` | Post ↔ Tag |
| `_case_study_services` | CaseStudy ↔ Service |

Each table has two columns, `A` and `B`, with a unique index on `(A, B)` (on MySQL, Prisma uses a unique index rather than a primary key) and an index on `B`. You never query them directly: use `connect` / `set` on the relation field.

---

## 2. Module diagrams

### 2.1 Users & Access

```mermaid
erDiagram
    User |o--o| Author : "linked to"
    User ||--o{ UserToken : "has"
    User |o--o{ AuditLog : "performed"

    User {
        String id PK "cuid"
        String email UK "lowercase"
        String name
        String passwordHash "bcrypt"
        Role role "default AUTHOR"
        Boolean active "default true"
        DateTime lastLoginAt "nullable"
        DateTime passwordChangedAt "nullable"
        Int sessionVersion "default 0"
        Int failedLoginCount "default 0"
        DateTime lockedUntil "nullable"
        DateTime createdAt
        DateTime updatedAt
    }
    UserToken {
        String id PK
        String userId FK "cascade delete"
        UserTokenType type
        String tokenHash UK "SHA-256 hex"
        DateTime expiresAt
        DateTime usedAt "nullable"
        DateTime createdAt
    }
    AuditLog {
        String id PK
        String actorId FK "nullable"
        String action
        String entityType
        String entityId
        Json changes "nullable"
        String ip "nullable"
        String userAgent "nullable"
        DateTime createdAt
    }
    Author {
        String id PK
        String userId FK, UK "nullable"
        String slug UK
    }
```

A **User** is someone who can sign in to the dashboard. An **Author** is a public byline on the blog. The two are separate so that WordPress authors who will never sign in can still own posts (their `userId` is null).

### 2.2 Blog

```mermaid
erDiagram
    Author ||--o{ Post : "writes"
    Media |o--o{ Author : "avatar"
    Media |o--o{ Post : "featured image"
    Post |o--o| Seo : "has SEO"
    Post ||--o{ PostRevision : "has history"
    Post }o--o{ Category : "filed under"
    Post }o--o{ Tag : "tagged with"
    Category |o--o{ Category : "parent of"

    Author {
        String id PK
        String userId FK, UK "nullable"
        String name
        String slug UK
        String bio "nullable"
        String avatarId FK "nullable"
        Int wpAuthorId UK "nullable"
    }
    Post {
        String id PK
        Int wpId UK "nullable"
        String title
        String slug UK
        String excerpt "nullable"
        Json content "TipTap JSON"
        String contentHtml "LongText"
        ContentStatus status "default DRAFT"
        DateTime publishedAt "nullable"
        DateTime scheduledAt "nullable"
        String featuredImageId FK "nullable"
        String authorId FK
        String legacyPath "nullable"
        DateTime createdAt
        DateTime updatedAt
    }
    PostRevision {
        String id PK
        String postId FK "cascade delete"
        String title
        Json content
        String contentHtml "LongText"
        String excerpt "nullable"
        String savedById FK "nullable"
        DateTime createdAt
    }
    Category {
        String id PK
        Int wpId UK "nullable"
        String name
        String slug UK
        String description "nullable"
        String parentId FK "nullable"
    }
    Tag {
        String id PK
        Int wpId UK "nullable"
        String name
        String slug UK
    }
    Seo {
        String id PK
        String postId FK, UK
    }
    Media {
        String id PK
    }
```

### 2.3 Case Studies

```mermaid
erDiagram
    Industry |o--o{ CaseStudy : "classifies"
    CaseStudy }o--o{ Service : "delivered"
    Media |o--o{ CaseStudy : "featured image / logo"
    CaseStudy |o--o| Seo : "has SEO"
    User |o--o{ CaseStudy : "created"

    CaseStudy {
        String id PK
        String title
        String slug UK
        String summary "nullable"
        String clientName
        Boolean showClientName "default true"
        String clientLogoId FK "nullable"
        String industryId FK "nullable"
        Json content "all page sections"
        String featuredImageId FK "nullable"
        ContentStatus status "default DRAFT"
        Boolean featured "default false"
        Int sortOrder "default 0"
        DateTime publishedAt "nullable"
        DateTime scheduledAt "nullable"
        String createdById FK "nullable"
        DateTime trashedAt "nullable"
        ContentStatus statusBeforeTrash "nullable"
        DateTime createdAt
        DateTime updatedAt
    }
    Industry {
        String id PK
        String name UK
        String slug UK
    }
    Service {
        String id PK
        String name
        String slug UK
    }
    Seo {
        String id PK
        String caseStudyId FK, UK
    }
    Media {
        String id PK
    }
    User {
        String id PK
    }
```

### 2.4 Jobs & Applications

```mermaid
erDiagram
    Job ||--o{ Application : "receives"
    Job |o--o| Seo : "has SEO"
    User |o--o{ Job : "created"

    Job {
        String id PK
        String title
        String slug UK
        String location
        EmploymentType employmentType "default FULL_TIME"
        WorkMode workMode "default ONSITE"
        String education "nullable"
        Decimal experienceYears "nullable, e.g. 2.5"
        Json description
        Json requirements "nullable"
        JobStatus status "default DRAFT"
        DateTime postedAt "nullable"
        DateTime closesAt "nullable"
        String createdById FK "nullable"
        DateTime createdAt
        DateTime updatedAt
    }
    Application {
        String id PK
        String jobId FK
        String name
        String email "lowercase"
        String phone "nullable"
        Decimal totalExperience "nullable, years"
        Int noticePeriodDays "nullable"
        Int expectedSalary "nullable, monthly"
        String salaryCurrency "nullable, ISO 4217"
        String resumeKey "private storage key"
        String resumeFileName
        Int resumeSize "bytes"
        String resumeMimeType
        String coverLetter "nullable"
        ApplicationStatus status "default NEW"
        String notes "nullable, HR only"
        DateTime consentAt "nullable"
        DateTime createdAt
        DateTime updatedAt
    }
    Seo {
        String id PK
        String jobId FK, UK
    }
    User {
        String id PK
    }
```

### 2.5 Shared (Media, Seo, Redirect)

```mermaid
erDiagram
    User |o--o{ Media : "uploaded"
    Media |o--o{ Post : "featuredImage"
    Media |o--o{ Author : "avatar"
    Media |o--o{ CaseStudy : "featuredImage / clientLogo"
    Media |o--o{ Seo : "ogImage / twitterImage"
    Post |o--o| Seo : "owner"
    Job |o--o| Seo : "owner"
    CaseStudy |o--o| Seo : "owner"

    Media {
        String id PK
        Int wpId UK "nullable"
        String storageKey "nullable"
        String url
        String filename
        String mimeType
        Int width "nullable"
        Int height "nullable"
        Int size "bytes, nullable"
        String alt "nullable"
        String caption "nullable"
        String uploadedById FK "nullable"
        DateTime createdAt
        DateTime updatedAt
    }
    Seo {
        String id PK
        String postId FK, UK "nullable, cascade"
        String jobId FK, UK "nullable, cascade"
        String caseStudyId FK, UK "nullable, cascade"
        String title "nullable"
        String description "nullable"
        String canonicalUrl "nullable"
        String focusKeyword "nullable"
        String ogTitle "nullable"
        String ogDescription "nullable"
        String ogImageId FK "nullable"
        String twitterCard "default summary_large_image"
        String twitterTitle "nullable"
        String twitterDescription "nullable"
        String twitterImageId FK "nullable"
        Boolean noindex
        Boolean nofollow
        String schemaType "nullable"
        Json schemaJson "nullable"
        DateTime createdAt
        DateTime updatedAt
    }
    Redirect {
        String id PK
        String fromPath UK
        String toPath
        Int statusCode "default 301"
        Int hits "default 0"
        DateTime createdAt
        DateTime updatedAt
    }
    Post {
        String id PK
    }
    Job {
        String id PK
    }
    CaseStudy {
        String id PK
    }
    Author {
        String id PK
    }
    User {
        String id PK
    }
```

---

## 3. Enums

| Enum | Values | Used by |
|---|---|---|
| `Role` | `ADMIN` (shown as "Administrator"), `EDITOR`, `AUTHOR`, `HR` | `User.role` |
| `ContentStatus` | `DRAFT`, `SCHEDULED`, `PUBLISHED`, `ARCHIVED` | `Post.status`, `CaseStudy.status` (was `PostStatus`) |
| `JobStatus` | `DRAFT`, `OPEN`, `CLOSED` | `Job.status` |
| `EmploymentType` | `FULL_TIME`, `PART_TIME`, `INTERNSHIP` | `Job.employmentType` |
| `WorkMode` | `ONSITE`, `HYBRID`, `REMOTE` | `Job.workMode` |
| `ApplicationStatus` | `NEW`, `REVIEWING`, `SHORTLISTED`, `INTERVIEW`, `REJECTED`, `HIRED` | `Application.status` |
| `FormType` | `CONTACT`, `NEWSLETTER` | `FormSubmission.form` |
| `SubmissionStatus` | `NEW`, `CONTACTED`, `CLOSED`, `SPAM` | `FormSubmission.status` |
| `UserTokenType` | `PASSWORD_RESET`, `INVITE` | `UserToken.type` |

On MySQL each enum is an inline `ENUM(...)` column. Adding a value later is an `ALTER TABLE`, which Prisma generates.

---

## 4. Models in detail

**Required** means the column is `NOT NULL`. A field with a default is still required, but you don't have to supply it.

**MySQL type** shows the column type when it isn't the default. A plain `String` is `VARCHAR(191)`, `DateTime` is `DATETIME(3)` in UTC, and `Json` is `JSON` (on MariaDB, `LONGTEXT` checked with `json_valid`).

Relation fields such as `post` and `author` exist only in Prisma, not as columns. Each table lists them below as **Relations**.

### 4.1 User — `users`

**What:** one row per person who can sign in to the dashboard.
**Why:** it holds the credentials and the single `role` that drives every permission check (§6). Job candidates are never Users.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK, `cuid()` |
| email | String | ✔ | VARCHAR(254) | Unique. Lowercase it in the app before saving or looking it up. |
| name | String | ✔ | | Display name |
| passwordHash | String | ✔ | | bcrypt (60 chars) |
| role | Role | ✔ | ENUM | Default `AUTHOR` |
| active | Boolean | ✔ | | Default `true`. `false` blocks sign-in. Disable users rather than deleting them. |
| lastLoginAt | DateTime | — | | Set on successful sign-in |
| passwordChangedAt | DateTime | — | | |
| sessionVersion | Int | ✔ | | Default 0. Stored in the JWT. Bump it to sign the user out everywhere (on password change, role change or disable). |
| failedLoginCount | Int | ✔ | | Default 0. Reset on success. |
| lockedUntil | DateTime | — | | Brute-force lockout |
| createdAt / updatedAt | DateTime | ✔ | | |

**Relations:** `author`, `revisions`, `tokens`, `auditLogs`, `mediaUploaded`, `jobsCreated`, `caseStudiesCreated`.

### 4.2 UserToken — `user_tokens`

**What:** single-use tokens for "reset your password" and "you've been invited, set a password".
**Why:** Auth.js with the Credentials provider uses JWT sessions, so it has no session table. Reset and invite links need their own storage. The email link carries the raw token; only its SHA-256 hash is stored, so a database leak can't be used to take over accounts.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| userId | String | ✔ | | FK → User. Deleted with the user. |
| type | UserTokenType | ✔ | ENUM | `PASSWORD_RESET` / `INVITE` |
| tokenHash | String | ✔ | CHAR(64) | Unique. SHA-256 hex. |
| expiresAt | DateTime | ✔ | | e.g. 1 h for a reset, 7 days for an invite |
| usedAt | DateTime | — | | Set when used. A used token is rejected. |
| createdAt | DateTime | ✔ | | |

**Indexes:** `(userId, type)`.

### 4.2a LoginChallenge — `login_challenges`

**What:** the second sign-in step. After a correct password, a 6-digit code is emailed; this row is the pending sign-in until the code is entered.
**Why:** a stolen password alone can't open the dashboard. On in production; `ADMIN_LOGIN_2FA` overrides it. Logic: `src/lib/login.ts`.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| userId | String | ✔ | | FK → User. Deleted with the user. |
| tokenHash | String | ✔ | CHAR(64) | Unique. SHA-256 of the random token in the browser's httpOnly `adm_login_challenge` cookie. |
| codeHash | String | ✔ | CHAR(64) | HMAC-SHA256 of the code, keyed with `AUTH_SECRET`, so a database copy alone can't be brute-forced back to a code. |
| attempts | Int | ✔ | | Wrong codes for the current code. At 5 the sign-in must start again. |
| sends | Int | ✔ | | Emails sent (first + resends). At most 4. |
| lastSentAt | DateTime | ✔ | | Resends wait 30 s after the previous email. |
| expiresAt | DateTime | ✔ | | 10 minutes after each email. |
| usedAt | DateTime | — | | Set when the right code signs in. A used row is rejected. |
| ip | String | — | VARCHAR(45) | Where the password was entered. |
| createdAt | DateTime | ✔ | | At most 5 rows per user per 15 minutes. Rows older than a day are deleted when a new sign-in starts. |

**Indexes:** `(userId, createdAt)`.

### 4.3 AuditLog — `audit_logs`

**What:** an append-only list of important actions (who, what, on which record, what changed).
**Why:** accountability for publishing, role changes and access to candidates' personal data. It is also the **history of application status changes**. The app never updates or deletes these rows.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| actorId | String | — | | FK → User. Set to null if the user is deleted. Null for system actions (e.g. the scheduler). |
| action | String | ✔ | VARCHAR(100) | e.g. `post.publish`, `application.status_change`, `application.resume_download`, `user.role_change`, `auth.login_failed` |
| entityType | String | ✔ | VARCHAR(50) | `Post`, `Job`, `Application`, `CaseStudy`, `User`, … |
| entityId | String | ✔ | | ID of the affected row. There is no foreign key, so log rows survive deletes. |
| changes | Json | — | JSON | e.g. `{"status":{"from":"NEW","to":"REVIEWING"}}` |
| ip | String | — | VARCHAR(45) | Fits IPv6 |
| userAgent | String | — | VARCHAR(512) | |
| createdAt | DateTime | ✔ | | |

**Indexes:** `(entityType, entityId, createdAt)` for one record's history, `(actorId, createdAt)` for one user's activity, `(action, createdAt)` for actions of a given type.

### 4.4 Author — `authors`

**What:** the public byline on blog posts (`/author/<slug>`).
**Why:** imported WordPress authors exist with no login (`userId` = null). `wpAuthorId` makes the import idempotent: re-running it updates rows instead of duplicating them.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| userId | String | — | | FK → User, **unique** (at most one author profile per user). Set to null if the user is deleted. |
| name | String | ✔ | | |
| slug | String | ✔ | VARCHAR(200) | Unique |
| bio | String | — | TEXT | Short bio at the top of the author page |
| jobTitle | String | — | VARCHAR(150) | Designation shown in bylines and on the author page |
| about | String | — | TEXT | Author page: paragraphs separated by blank lines |
| highlights, expertise, qualifications | String | — | TEXT | Author page lists, one item per line |
| education | String | — | VARCHAR(300) | Author page |
| linkedinUrl | String | — | VARCHAR(300) | Author page |
| avatarId | String | — | | FK → Media. Set to null if the image is deleted. |
| wpAuthorId | Int | — | | Unique. WordPress user ID. |

An Author who still has posts **cannot be deleted** (Restrict). Reassign the posts first.

### 4.5 Post — `posts`

**What:** a blog article.
**Why:** `content` (TipTap JSON) is what the editor loads and saves. `contentHtml` is rendered on save, so the public site serves HTML without rendering TipTap on every request. `wpId` and `legacyPath` tie the post back to WordPress.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| wpId | Int | — | | Unique. WordPress post ID. |
| title | String | ✔ | VARCHAR(255) | |
| slug | String | ✔ | VARCHAR(200) | Unique (WordPress `post_name` is also 200) |
| excerpt | String | — | TEXT | |
| content | Json | ✔ | JSON | TipTap document |
| contentHtml | String | ✔ | LONGTEXT | Rendered HTML |
| status | ContentStatus | ✔ | ENUM | Default `DRAFT` |
| publishedAt | DateTime | — | | Set on first publish only |
| scheduledAt | DateTime | — | | For `SCHEDULED` |
| featuredImageId | String | — | | FK → Media (set to null on delete) |
| authorId | String | ✔ | | FK → Author (Restrict) |
| legacyPath | String | — | VARCHAR(500) | Original WordPress path |
| createdAt / updatedAt | DateTime | ✔ | | |

**Indexes:**

- `(status, publishedAt)`: published posts, newest first.
- `(status, scheduledAt)`: the scheduler.
- `(authorId, status)`: author archive pages and "my posts".

**Relations:** `author`, `featuredImage`, `categories` (m-n), `tags` (m-n), `seo` (0..1), `revisions`.

### 4.6 PostRevision — `post_revisions`

**What:** a snapshot of a post at each save. **Why:** to show history and restore earlier content. Revisions are deleted with their post.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| postId | String | ✔ | | FK → Post, cascade delete |
| title | String | ✔ | VARCHAR(255) | |
| content | Json | ✔ | JSON | |
| contentHtml | String | ✔ | LONGTEXT | |
| excerpt | String | — | TEXT | |
| savedById | String | — | | FK → User (set to null on delete) |
| createdAt | DateTime | ✔ | | |

**Indexes:** `(postId, createdAt)`. Consider keeping only the last N revisions per post (e.g. 30).

### 4.7 Category — `categories`

**What:** hierarchical blog taxonomy. **Why:** `parentId` points to another category, which allows nesting as in WordPress.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| wpId | Int | — | | Unique. WordPress term ID. |
| name | String | ✔ | VARCHAR(200) | |
| slug | String | ✔ | VARCHAR(200) | Unique across all categories |
| description | String | — | TEXT | Archive intro and meta description |
| parentId | String | — | | FK → Category. Children get null if the parent is deleted. |

### 4.8 Tag — `tags`

**What:** flat blog taxonomy. **Why:** cross-cutting topics.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| wpId | Int | — | | Unique |
| name | String | ✔ | VARCHAR(200) | |
| slug | String | ✔ | VARCHAR(200) | Unique |

### 4.9 CaseStudy — `case_studies`

**What:** a portfolio case study: client, industry, archive-card fields, and every section of its page.
**Why:** the page is a fixed template of structured sections (hero, project glimpse, overview + diagram, challenges with their solutions, features, tech stack, results + screenshots, before/after, CTA). They are only ever read together, so they live in one `content` JSON document whose shape is defined and validated by `src/lib/case-studies/content.ts` (the dashboard form, the save action and the public page all use it). Columns are kept for what the archive page sorts or filters on. Industry is a separate table because it drives the archive filter tabs.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| title | String | ✔ | VARCHAR(255) | |
| slug | String | ✔ | VARCHAR(200) | Unique |
| summary | String | — | TEXT | Listing card text |
| clientName | String | ✔ | VARCHAR(255) | |
| showClientName | Boolean | ✔ | | Default `true`. Set to `false` for NDA clients; the industry is shown instead. |
| clientLogoId | String | — | | FK → Media |
| industryId | String | — | | FK → Industry (set to null on delete) |
| content | Json | ✔ | JSON | All page sections; plain text and image references (`{url, alt, width, height}` of uploaded media), validated on save |
| featuredImageId | String | — | | FK → Media |
| status | ContentStatus | ✔ | ENUM | Default `DRAFT` |
| featured | Boolean | ✔ | | Default `false`. Shown on the homepage and services pages. |
| sortOrder | Int | ✔ | | Default 0. Manual ordering. |
| publishedAt / scheduledAt | DateTime | — | | Same rules as Post |
| createdById | String | — | | FK → User |
| trashedAt / statusBeforeTrash | DateTime / ContentStatus | — | | Trash, same rules as Post |
| createdAt / updatedAt | DateTime | ✔ | | |

**Indexes:** `(trashedAt)`, `(status, publishedAt)`, `(status, scheduledAt)`, `(featured, sortOrder)`.
**Relations:** `industry`, `services` (m-n), `clientLogo`, `featuredImage`, `seo`, `createdBy`.

### 4.10 / 4.11 (removed)

`case_study_metrics` and `case_study_images` were dropped in migration `case_study_sections`: results and screenshots are part of `case_studies.content`.

### 4.12 Industry — `industries` · Service — `services`

**What:** lookup lists for case studies. An Industry has many case studies. Services are many-to-many with case studies, and their slugs should match the existing `/services/...` routes so a case study can link to its service pages.

| Field | Type | Required | Notes |
|---|---|---|---|
| id | String | ✔ | PK |
| name | String | ✔ | Unique on Industry; not unique on Service |
| slug | String | ✔ | Unique |

### 4.13 Job — `jobs`

**What:** a job opening.
**Why:** HR creates it as `DRAFT`, opens it (`OPEN`, which sets `postedAt` once), and closes it (`CLOSED`, by hand or after `closesAt`). The fields also feed Google `JobPosting` structured data.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| title | String | ✔ | VARCHAR(255) | |
| slug | String | ✔ | VARCHAR(200) | Unique |
| location | String | ✔ | VARCHAR(255) | City, or "Remote" |
| employmentType | EmploymentType | ✔ | ENUM | Default `FULL_TIME` |
| workMode | WorkMode | ✔ | ENUM | Default `ONSITE` |
| education | String | — | VARCHAR(500) | e.g. "BS Computer Science or equivalent" |
| experienceYears | Decimal | — | DECIMAL(4,1) | Minimum years, e.g. 2.5 |
| description | Json | ✔ | JSON | TipTap |
| requirements | Json | — | JSON | TipTap |
| status | JobStatus | ✔ | ENUM | Default `DRAFT` |
| postedAt | DateTime | — | | `datePosted` |
| closesAt | DateTime | — | | `validThrough` |
| createdById | String | — | | FK → User |
| createdAt / updatedAt | DateTime | ✔ | | |

**Indexes:** `(status, postedAt)` for the careers listing.
A job that has applications cannot be deleted (Restrict). Close it instead.

**Mapping to Google `JobPosting`** (done in code):

- `employmentType`: `FULL_TIME` → `FULL_TIME`, `PART_TIME` → `PART_TIME`, `INTERNSHIP` → **`INTERN`**.
- `workMode`: `REMOTE` → `jobLocationType: "TELECOMMUTE"`.

### 4.14 Application — `applications`

**What:** one candidate's application to one job.
**Why:** this is the HR inbox. Candidates have no accounts, so their details are stored on the row. The resume is a **private** file: only its storage key is stored, and the dashboard serves it through a short-lived signed URL after a permission check.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| jobId | String | ✔ | | FK → Job (Restrict) |
| name | String | ✔ | | |
| email | String | ✔ | VARCHAR(254) | Lowercase. Not unique: one person may apply to many jobs. |
| phone | String | — | VARCHAR(50) | |
| totalExperience | Decimal | — | DECIMAL(4,1) | Years, e.g. 3.5 (max 999.9) |
| noticePeriodDays | Int | — | | e.g. 0 / 15 / 30 / 60 / 90 |
| expectedSalary | Int | — | | Monthly, whole currency units |
| salaryCurrency | String | — | CHAR(3) | ISO 4217 (`PKR`, `USD`, …) |
| resumeKey | String | ✔ | VARCHAR(1024) | Private storage object key |
| resumeFileName | String | ✔ | VARCHAR(255) | Original name, used when downloading |
| resumeSize | Int | ✔ | | Bytes |
| resumeMimeType | String | ✔ | VARCHAR(127) | Allow only PDF / DOC / DOCX |
| coverLetter | String | — | TEXT | |
| status | ApplicationStatus | ✔ | ENUM | Default `NEW` |
| notes | String | — | TEXT | Internal HR notes |
| consentAt | DateTime | — | | When the candidate accepted the privacy notice |
| createdAt / updatedAt | DateTime | ✔ | | |

**Indexes:**

- `(jobId, status)`: the inbox for one job, filtered by stage.
- `(status, createdAt)`: all new applications, newest first.
- `(email)`: "has this person applied before?"

**Prisma note:** `Decimal` fields come back as `Prisma.Decimal` objects, not JavaScript numbers. Convert them with `.toNumber()` for display, and pass strings or numbers when writing.

### 4.15 Media — `media`

**What:** the media library, one row per uploaded file.
**Why:** featured images, avatars, case-study images and SEO share images all point here, so alt text and dimensions are stored once.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| wpId | Int | — | | Unique. WordPress attachment ID. |
| storageKey | String | — | VARCHAR(1024) | Object key in storage, needed to delete or move the file. Null for files not yet migrated. |
| url | String | ✔ | VARCHAR(2048) | Public CDN URL |
| filename | String | ✔ | VARCHAR(255) | |
| mimeType | String | ✔ | VARCHAR(127) | |
| width / height | Int | — | | Pixels |
| size | Int | — | | Bytes |
| alt | String | — | VARCHAR(500) | |
| caption | String | — | TEXT | |
| uploadedById | String | — | | FK → User |
| createdAt / updatedAt | DateTime | ✔ | | |

**Delete behaviour:** deleting a Media row sets every reference to it to null (featured images, avatars, logos, OG and Twitter images). Case-study section images are stored as URLs inside `case_studies.content`, so check those before deleting a file. The admin should show where an image is used before allowing the delete.

### 4.16 Seo — `seo`

**What:** SEO overrides for **one** Post, Job or CaseStudy.
**Why:** a single table means one admin "SEO panel" component and one `buildMetadata()` helper for every content type. It keeps real foreign keys, and each SEO row is deleted along with its owner. Fields left null fall back to the owner's own title, excerpt and image.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| postId | String | — | | FK → Post, **unique**, cascade delete |
| jobId | String | — | | FK → Job, **unique**, cascade delete |
| caseStudyId | String | — | | FK → CaseStudy, **unique**, cascade delete |
| title | String | — | VARCHAR(255) | `<title>` override |
| description | String | — | TEXT | Meta description |
| canonicalUrl | String | — | VARCHAR(2048) | |
| focusKeyword | String | — | VARCHAR(255) | Editorial only (from Rank Math) |
| ogTitle / ogDescription | String | — | VARCHAR(255) / TEXT | |
| ogImageId | String | — | | FK → Media |
| twitterCard | String | ✔ | VARCHAR(32) | Default `summary_large_image` |
| twitterTitle / twitterDescription | String | — | VARCHAR(255) / TEXT | |
| twitterImageId | String | — | | FK → Media |
| noindex / nofollow | Boolean | ✔ | | Default `false`. `noindex` also excludes the page from the sitemap. |
| schemaType | String | — | VARCHAR(64) | JSON-LD `@type`. When null, the owner type decides: Post → `Article`, Job → `JobPosting`, CaseStudy → `CreativeWork`. |
| schemaJson | Json | — | JSON | Extra or custom JSON-LD |
| createdAt / updatedAt | DateTime | ✔ | | |

**Rule (enforced in the app, not the database): exactly one of `postId`, `jobId` and `caseStudyId` is set.** Always create a Seo row through its owner, for example `prisma.post.update({ data: { seo: { upsert: … } } })`, which makes a wrong owner impossible. A database CHECK constraint is not used, because MySQL forbids CHECK constraints on columns that have `ON DELETE CASCADE` foreign keys.

### 4.17 Redirect — `redirects`

**What:** a rule that sends one path to another. **Why:** preserves rankings when WordPress URLs can't be mapped 1:1, or when a slug changes. Middleware looks the rule up by `fromPath`, and `hits` shows which rules are still used.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| fromPath | String | ✔ | VARCHAR(512) | Unique. Path only. **Normalise it to lowercase** (see §8.3). |
| toPath | String | ✔ | VARCHAR(2048) | Path or absolute URL |
| statusCode | Int | ✔ | | Default 301. The app allows 301/302/307/308/410. |
| hits | Int | ✔ | | Default 0 |
| createdAt / updatedAt | DateTime | ✔ | | |

### 4.18 FormSubmission — `form_submissions`

**What:** one submission of a public form: an enquiry (contact form on the home, contact and case-studies pages) or a blog newsletter sign-up.
**Why:** the forms email the team inbox, but email can fail or get lost. Each submission is **saved first**, then emailed, so every lead is kept and can be followed up in the dashboard (**Forms → Submissions**). Career applications are not stored here; they are `Application` rows.

| Field | Type | Required | MySQL type | Notes |
|---|---|---|---|---|
| id | String | ✔ | | PK |
| form | FormType | ✔ | ENUM | `CONTACT` or `NEWSLETTER` |
| source | String | ✔ | VARCHAR(50) | Where it was sent from: `home-hero`, `home-v1-contact`, `contact-page`, `case-studies`, `blog` |
| name | String | — | VARCHAR(100) | Not collected by the newsletter form |
| email | String | ✔ | VARCHAR(254) | Lowercase. Not unique: one person may write several times. |
| phone | String | — | VARCHAR(50) | |
| company | String | — | VARCHAR(200) | |
| service | String | — | VARCHAR(100) | The service chosen on the enquiry form |
| message | String | — | TEXT | |
| status | SubmissionStatus | ✔ | ENUM | Default `NEW`. The "All" list hides `SPAM`. |
| notes | String | — | TEXT | Internal follow-up notes |
| emailSent | Boolean | ✔ | | Default false; set true once the notification email is sent. False = follow up from the dashboard. |
| recaptchaScore | Float | — | DOUBLE | Google reCAPTCHA v3 score, 0.0 (bot) – 1.0 (human). Null when reCAPTCHA is off or Google was unreachable. Under `RECAPTCHA_MIN_SCORE` (default 0.5), or with a missing/invalid token, the row is saved as `SPAM` with a note and no email is sent. |
| pageUrl | String | — | VARCHAR(1024) | The page's Referer header, when sent |
| ip | String | — | VARCHAR(45) | For spotting spam |
| userAgent | String | — | VARCHAR(512) | |
| createdAt / updatedAt | DateTime | ✔ | | |

**Indexes:**

- `(form, status, createdAt)`: e.g. new enquiries, newest first.
- `(status, createdAt)`: all new submissions (the sidebar count).
- `(email)`: "has this person written before?"

**If email fails:** the visitor is still told their message was sent when the row was saved, because the team can see it in the dashboard (flagged "Email not sent"). They see an error only when both the database and the email fail.

---

## 5. How data flows

### 5.1 An author saves a draft

All of these steps run in one `prisma.$transaction`:

1. **`posts` insert/update:**
   - `status = DRAFT`
   - `authorId` = the Author linked to the current User
   - `content` = TipTap JSON
   - `contentHtml` = HTML rendered on the server (sanitised)
2. **`_post_categories` / `_post_tags`:** replaced with the selected items (`set: [...]`). A tag typed in that doesn't exist yet creates a `tags` row first.
3. **`seo` upsert, through the post:** only if an SEO field was filled in.
4. **`post_revisions` insert:** a snapshot, with `savedById` = the current user.

### 5.2 An author (or editor) publishes a post

Authors can publish their own posts directly (§6). All of these steps run in one transaction:

1. The same writes as 5.1, plus `status = PUBLISHED`. Set `publishedAt = now()` only if it is still null, so republishing never changes the public date.
2. **If the slug changed after the first publish:**
   - insert a `redirects` row `/old-slug` → `/new-slug` (301);
   - point any existing redirect whose `toPath` was the old slug at the new slug, so there are no redirect chains.
3. `audit_logs` insert: `action = "post.publish"`, `entityType = "Post"`, and the actor.

After the commit, call `revalidatePath` for the post, the blog index, its category and tag archives, and the sitemap.

**Scheduling:** save with `status = SCHEDULED` and a `scheduledAt` time. A cron job runs:

`UPDATE posts SET status = 'PUBLISHED', publishedAt = scheduledAt WHERE status = 'SCHEDULED' AND scheduledAt <= UTC_TIMESTAMP(3)`

The `(status, scheduledAt)` index keeps this query cheap. For each published post, the job writes an `audit_logs` row with `actorId` null and revalidates the pages. Case studies use the same flow.

### 5.3 A candidate applies for a job

1. **Validate:** the public form posts to a route handler. Zod validates the input, and the handler checks that the job's `status = OPEN` and that `closesAt` is null or in the future.
2. **Upload the resume to private storage.** The server checks the MIME type and size (e.g. at most 5 MB, PDF/DOC/DOCX only), generates `resumeKey = resumes/YYYY/MM/<cuid>.<ext>`, and uploads with no public access.
3. **Insert the `applications` row:**
   - `jobId`, `name`, lowercased `email`, `phone`
   - `totalExperience` (e.g. `3.5`), `noticePeriodDays`, `expectedSalary`, `salaryCurrency`
   - `resumeKey`, `resumeFileName`, `resumeSize`, `resumeMimeType`
   - `coverLetter`, `consentAt = now()`, `status = NEW`
4. **Send email:** Nodemailer notifies HR and sends the candidate an acknowledgement. No `users` row is ever created for a candidate.
5. **If something fails:** if the insert fails, delete the uploaded file. If the upload fails, insert nothing.

### 5.4 HR changes an application's status

One transaction:

1. **`applications` update:** set `status`, and `notes` if they were edited. `updatedAt` updates automatically.
2. **`audit_logs` insert:**
   - `action = "application.status_change"`, `entityType = "Application"`, `entityId`
   - `changes = {"status":{"from":"REVIEWING","to":"SHORTLISTED"}}`
   - `actorId` = the HR user

This log is the application's status timeline.

Optionally, email the candidate when the status becomes `INTERVIEW` or `REJECTED`.

**Downloading a resume:**

1. Check the role (§6).
2. Insert an `audit_logs` row with `"application.resume_download"`.
3. Return a signed URL for `resumeKey` that expires in about 60 seconds, with `Content-Disposition` set to `resumeFileName`.

### 5.5 Sign-in, password reset, invites

- **Sign in:**
  1. Look up `users` by the lowercased email.
  2. Reject the sign-in if `active = false` or `lockedUntil > now`.
  3. Run `bcrypt.compare`.
  4. On failure, increment `failedLoginCount`. After 5 failures, set `lockedUntil` to now + 15 min.
  5. With two-step sign-in off: on success, reset the counter, set `lastLoginAt`, and put `sessionVersion` into the JWT.
  6. With two-step sign-in on (production): on success, create a `login_challenges` row, email the 6-digit code and set the challenge cookie. Entering the right code marks the row used and then does step 5. Auth.js refuses email + password alone in this mode.
- **Every request:** the `jwt` callback compares the token's `sessionVersion` with the database value. They can be cached briefly. A mismatch means the user is signed out.
- **Forgot password:**
  1. Create a random token. Insert into `user_tokens` with `type = PASSWORD_RESET`, `tokenHash = sha256(token)` and `expiresAt` = now + 1 h. Email the link.
  2. When the link is used, find the row by hash. It must be unused and not expired.
  3. Update `passwordHash` and `passwordChangedAt`, increment `sessionVersion`, and set `usedAt`.
- **Invite:**
  1. An admin creates a `users` row with an unusable random hash, plus a `user_tokens` row with `type = INVITE` (7 days).
  2. The invitee sets a password the same way as a reset.

### 5.6 Admin manages users

- **Create:** usually through an invite (5.5). If the person writes blog posts, also create an `authors` row with `userId`, or link the imported WordPress author.
- **Change role:**
  1. Update `role` and increment `sessionVersion`, which signs the user out so the new permissions apply immediately.
  2. Write an `audit_logs` row with `user.role_change`.
- **Disable:** set `active = false` and increment `sessionVersion`. Prefer this to deleting.
- **Delete (rare):** the user's tokens are deleted. `authors.userId`, `post_revisions.savedById`, `audit_logs.actorId`, `media.uploadedById`, `jobs.createdById` and `case_studies.createdById` are set to null. Posts survive, because they belong to the Author.

### 5.7 What deleting does

| Delete a… | Effect |
|---|---|
| Post | Its `seo` and `post_revisions` rows are deleted, and its join-table rows are removed |
| CaseStudy | Its `seo` and join-table rows are deleted (uploaded images stay in the media library) |
| Job with applications | **Blocked.** Close the job instead. |
| Job without applications | Its `seo` row is deleted |
| Author with posts | **Blocked** |
| User | Tokens deleted; every other reference set to null |
| Media | References set to null (images inside `case_studies.content` are plain URLs and are not updated) |
| Category | Children's `parentId` set to null; join rows removed |
| Industry | `case_studies.industryId` set to null |
| Tag / Service | Join rows removed |

---

## 6. Role → module permission matrix

> This is the policy the admin should enforce. Check it on the **server**, in every server action and route handler. Hiding buttons in the UI is not enough.

**Legend:** C = create · R = read in the dashboard · U = update · D = delete · P = publish / change status · *own* = only records the user authored or created · — = no access

| Resource | ADMIN (Administrator) | EDITOR | AUTHOR | HR |
|---|---|---|---|---|
| **Blog — Posts** | CRUDP | CRUDP | C, R; U and P *own*; D *own* drafts (archive *own* published) | — |
| Blog — Categories | CRUD | CRUD | R (assign only) | — |
| Blog — Tags | CRUD | CRUD | C, R | — |
| Blog — Authors (bylines) | CRUD | CRUD | R; U *own* profile | — |
| Blog — Revisions | R, restore | R, restore | R, restore on *own* posts | — |
| SEO (on posts / case studies) | CRUD | CRUD | U on *own* posts | — |
| SEO (on jobs) | CRUD | — | — | CRUD |
| **Case Studies** (+ industries) | CRUDP | CRUDP | CRUDP | — |
| **Jobs — Jobs** | CRUDP | — | — | CRUDP |
| Jobs — Applications | R, U, P, D | — | — | R, U, P |
| Jobs — Resume download | ✔ | — | — | ✔ |
| **Form submissions** (enquiries, newsletter sign-ups, CSV export) | R, U, P, D | R, U, P, D | R, U, P, D | — |
| **Media library** | CRUD | CRUD | C, R; U and D *own* (only if unused) | C, R |
| **Redirects** | CRUD | CRUD | — | — |
| **Users** (add, edit, roles, deactivate, delete, reset passwords) | CRUD | — | — | — |
| Users — own profile & password | U | U | U | U |
| Audit log | R | — | — | R (Application entries only) |

Rules:

- **Authors publish directly.** They can publish, edit and unpublish (archive) **their own** posts. They cannot touch other authors' posts.
- **Form submissions hold visitors' contact details.** Administrators, Editors and Authors can see, export and delete them; HR can't. The list is `SUBMISSION_ROLES` in `src/lib/authz.ts`.
- **Applications hold personal data.** Only Administrators can hard-delete them, for data-removal requests. HR rejects instead.
- **The last active Administrator** can never be demoted, disabled or deleted. Nobody can change their own role or deactivate/delete themselves.
- **Super Admin was merged into Administrator** (migration `merge_super_admin_into_admin`, 2026-12-15).
- **Nobody** can change their own role.

---

## 7. Decisions & changes from the original schema

### 7.1 Decisions (2026-12-15)

| Question | Decision |
|---|---|
| Database | **MySQL / MariaDB** |
| Author → editor review step? | **No.** Authors publish their own posts directly, so `ContentStatus` has no `PENDING_REVIEW`. |
| Experience format | **Years with one decimal** (`DECIMAL(4,1)`, e.g. 3.5) on both `Application.totalExperience` and `Job.experienceYears` |
| SEO for jobs and case studies | **One shared `Seo` table** with a nullable, unique FK per owner (replaces `PostSeo`) |

### 7.2 What changed

- **Provider** `postgresql` → `mysql`. Every model has a lowercase `@@map` table name, and implicit many-to-many relations have lowercase names.
- **Native types** added for every long or indexed string (§8.1).
- **Enums:**
  - `PostStatus` → `ContentStatus` (shared with CaseStudy).
  - Added `EmploymentType`, `WorkMode`, `UserTokenType`.
- **New models:** `CaseStudy`, `Industry`, `Service`, `Seo` (replaces `PostSeo`), `UserToken`, `AuditLog`.
- **User:** added `updatedAt`, `lastLoginAt`, `passwordChangedAt`, `sessionVersion`, `failedLoginCount` and `lockedUntil`.
- **Job:**
  - `type String` → `employmentType` + `workMode`.
  - Added `education`, `experienceYears`, `createdById`, `updatedAt` and an `(status, postedAt)` index.
- **Application:**
  - `resumeUrl` → `resumeKey`, `resumeFileName`, `resumeSize`, `resumeMimeType`.
  - Added `totalExperience`, `noticePeriodDays`, `expectedSalary`, `salaryCurrency`, `consentAt` and `updatedAt`.
  - Indexes `(jobId, status)`, `(status, createdAt)` and `(email)`.
- **Post:** indexes `(status, scheduledAt)` and `(authorId, status)`.
- **Media:**
  - Added `storageKey`, `uploadedById` and `updatedAt`.
  - Back-relations renamed: `posts` → `postsFeatured`, `authors` → `authorAvatars`.
- **Redirect:** added `updatedAt`.
- **Department:** removed (2026-12-15, migration `remove_departments`). Jobs are no longer grouped by department.
- **Delete behaviour:** every optional relation now states its `onDelete: SetNull` explicitly. The behaviour is unchanged.

There was no migration history and no code used the old models, so no data migration was needed.

### 7.3 Still open / follow-ups

- **Careers filter mismatch.** [`src/lib/jobs.ts`](../src/lib/jobs.ts) `JOB_TYPES` mixes employment type and work mode: `full-time`, `part-time`, `internship`, `hybrid`, `online`. When the page is wired to Prisma, split it into two filters: `employmentType`, and `workMode` (with `online` → `REMOTE`).
- **Revision retention.** Cap the number of revisions per post, e.g. keep the last 30.
- **Application retention.** Decide how long to keep rejected applications. Then add a job that deletes or anonymises them and their resume files.
- **Duplicate applications.** Detect them in the app using the `email` index. There is intentionally no unique `(jobId, email)` constraint, because it would block legitimate re-applications.
- **Supabase.** `@supabase/supabase-js` is installed but unused. Choose the storage for media and private resumes: S3, R2, or Supabase Storage (Supabase Storage works without Supabase Postgres).

---

## 8. MySQL / MariaDB notes

### 8.1 Native types applied

On MySQL, a plain `String` becomes `VARCHAR(191)`. Every field that needs more has an explicit type:

| Type | Fields |
|---|---|
| `LONGTEXT` | Post.contentHtml, PostRevision.contentHtml |
| `TEXT` | Post.excerpt, PostRevision.excerpt, Author.bio, Category.description, CaseStudy.summary, Application.coverLetter, Application.notes, Media.caption, Seo.description / ogDescription / twitterDescription |
| `VARCHAR(2048)` | Media.url, Seo.canonicalUrl, Redirect.toPath |
| `VARCHAR(1024)` | Media.storageKey, Application.resumeKey |
| `VARCHAR(512)` | Redirect.fromPath (unique), AuditLog.userAgent |
| `VARCHAR(500)` | Post.legacyPath, Media.alt, Job.education |
| `VARCHAR(255)` | Post / PostRevision / Job / CaseStudy title, Job.location, CaseStudy.clientName, Media.filename, Application.resumeFileName, Seo.title / ogTitle / twitterTitle / focusKeyword |
| `VARCHAR(254)` | User.email (unique), Application.email |
| `VARCHAR(200)` | Slugs of Post, Author, Category, Tag, Job and CaseStudy (unique); Category.name, Tag.name |
| `VARCHAR(127)` | Media.mimeType, Application.resumeMimeType |
| `VARCHAR(64)` / `(50)` / `(45)` / `(32)` | Seo.schemaType / AuditLog.entityType and Application.phone / AuditLog.ip / Seo.twitterCard |
| `CHAR(64)` / `CHAR(3)` | UserToken.tokenHash / Application.salaryCurrency |
| `DECIMAL(4,1)` | Application.totalExperience, Job.experienceYears |
| default `VARCHAR(191)` | All IDs (cuid ≈ 25 chars), names, Industry / Service fields, passwordHash (60), AuditLog.entityId |

**Index length:** with `utf8mb4` and the `DYNAMIC` row format (the default since MySQL 5.7 and MariaDB 10.2), an index key can be up to 3072 bytes, which is `VARCHAR(768)` for a single column. The widest unique column is `fromPath` at 512 characters (2048 bytes), so it fits. `TEXT` and `JSON` columns are never indexed.

### 8.2 Json

- **MySQL 8:** a native `JSON` column.
- **MariaDB:** `JSON` is an alias for `LONGTEXT` with a `json_valid()` check. Reads and writes work normally.
- **Rule:** never filter *inside* Json fields (the TipTap documents, `schemaJson`, `AuditLog.changes`). JSON-path filters behave differently on MariaDB. Anything you need to filter or sort on is already a real column.
- **No `String[]` lists:** MySQL doesn't support them. Use relations or Json instead.

### 8.3 Case sensitivity and collation

- **Create the database with utf8mb4:**
  - `CREATE DATABASE ssasoft CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
  - `utf8mb4` is needed for emoji in WordPress content. Older XAMPP setups default to `latin1` or 3-byte `utf8`.
- **Comparisons ignore case and accents** under the default collations:
  - `User.email`: `A@x.com` = `a@x.com`, so duplicates are blocked, which is what we want. Still lowercase in the app.
  - Slugs: `resume-tips` and `Résumé-tips` collide. Generated slugs are lowercase ASCII anyway.
  - **`Redirect.fromPath`:** `/Blog/X` and `/blog/x` are the same key. Store `fromPath` lowercased, and lowercase the incoming path before looking it up in middleware. If a WordPress site ever relied on case-different URLs, those need a binary collation (`utf8mb4_bin`) on that column, added by hand-editing the migration SQL.
- **`mode: "insensitive"`** in Prisma queries is **not supported on MySQL**, where it throws an error. Searches are already case-insensitive through the collation, so just use `contains`.
- **Table names:** solved with lowercase `@@map` (see "Table naming" at the top).

### 8.4 Other notes

- **DateTime:** `DATETIME(3)`. Prisma always writes UTC. In raw SQL, compare with `UTC_TIMESTAMP(3)`, not `NOW()`, which uses the session time zone.
- **Decimal:** returned as `Prisma.Decimal`. Use `.toNumber()` in UI code, and serialise it before passing it from a server component to a client component.
- **FK indexes:** InnoDB creates an index for every foreign key automatically.
- **Full-text search:** if blog search is added later, MySQL uses `@@fulltext` indexes (Prisma `fullTextIndex`/`fullTextSearch`). Check the feature's status for your Prisma version before relying on it.
- **Enums:** stored as `ENUM` columns. Adding a value later is a migration.

### 8.5 Prisma 6.19.3 specifics and next steps

- **Next steps:**
  1. Set `DATABASE_URL="mysql://root:@localhost:3306/ssasoft"` (or your credentials) in `.env` / `.env.local`. Both currently contain a PostgreSQL URL.
  2. Start MySQL in XAMPP and create the database (§8.3).
  3. Run `npm run db:migrate -- --name init` to create the first migration and `migration_lock.toml` (provider `mysql`).
- **Prisma 7:** the `^6.0.0` range does not pull it in. When you upgrade:
  - the datasource `url` moves from the schema into `prisma.config.ts`;
  - the generator becomes `prisma-client`;
  - a driver adapter (`@prisma/adapter-mariadb`) is required.

  Do that upgrade as its own step.
- **Driver adapter:** `@prisma/adapter-mariadb` is optional on 6.x. It is not needed with the default engine.
