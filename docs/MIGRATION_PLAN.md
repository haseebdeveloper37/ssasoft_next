# SSA Soft: WordPress to Next.js Migration Plan

## Phases
1. Audit, plan, schema, header/footer (this delivery)
2. Homepage sections (from your screenshots) and marketing pages with static `metadata`
3. Auth.js (credentials + bcrypt), RBAC middleware, admin shell
4. Blog CMS: TipTap, media library, taxonomy, authors, revisions, scheduling, preview
5. SEO: `generateMetadata`, Article + BreadcrumbList JSON-LD, `sitemap.ts`, `robots.ts`, canonicals
6. WordPress importer, redirects, URL parity verification
7. Job portal: jobs, departments, public apply form, applications inbox
8. ISR and `revalidatePath/Tag` on publish, QA, staging cutover. No DNS change until sign-off.

## Step 1: Audit (run against the live site; I can't reach your WordPress from here)
| Item | Method | Output |
|---|---|---|
| Posts, pages, categories, tags, authors, media | WP REST `/wp-json/wp/v2/{posts,pages,categories,tags,users,media}?per_page=100&page=N` | `export/*.json` |
| Permalink structure | Settings > Permalinks; compare REST `link` values | `permalinks.csv` |
| Rank Math SEO | postmeta keys `rank_math_title`, `rank_math_description`, `rank_math_canonical_url`, `rank_math_focus_keyword`, `rank_math_robots`, `rank_math_facebook_*`, `rank_math_twitter_*`, `rank_math_schema_*` (or the `getHead` endpoint per URL) | `seo.json` |
| Existing redirects | Rank Math > Redirections export | `redirects.csv` |
| Indexed URLs | crawl `/sitemap_index.xml` | `indexed-urls.csv` (parity baseline) |
| Uploads | copy `wp-content/uploads` to S3/R2 | `media-map.json` (old to new URL) |
| Elementor pages | rebuilt by hand; export title, URL, meta only | `pages-seo.csv` |

## Step 2: Field mapping
- `slug`, `date_gmt` to `Post.slug`, `publishedAt` (unchanged); `modified_gmt` to `updatedAt`
- `content.rendered` to `contentHtml` and TipTap JSON; image URLs rewritten via `media-map.json`
- Rank Math fields to `PostSeo`; robots containing `noindex` sets `noindex=true`
- `legacyPath` keeps the original path as proof of URL parity

## Step 3: URLs
Blog routes follow the WP permalink setting found in the audit. Anything that can't map 1:1 goes into `Redirect` (301), resolved in middleware.

## Step 4: Cutover gate
Crawl old vs new: every indexed URL returns 200 or one 301 to a 200; titles, descriptions, canonicals, dates and JSON-LD match; sitemap diff has no unexpected entries.
