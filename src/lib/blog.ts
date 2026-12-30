// Public blog URLs. Every blog link in the app is built through these helpers, so changing the
// URL structure (e.g. after the WordPress permalink audit, docs/MIGRATION_PLAN.md Step 1) is a one-file change.
// Author pages live outside /blog/ (/author/jane-doe/); next.config.mjs redirects the old /blog/author/ addresses.
// WordPress-style pagination: /blog/page/2/, /blog/category/news/page/2/.

export const BLOG_PATH = "/blog/";
export const POSTS_PER_PAGE = 9;

/** Slugs that would collide with the archive routes under /blog/. */
export const RESERVED_POST_SLUGS = new Set(["page", "category", "tag", "author", "feed"]);

const withPage = (base: string, page = 1) => (page > 1 ? `${base}page/${page}/` : base);

export const postPath = (slug: string) => `/blog/${slug}/`;
export const blogPath = (page = 1) => withPage(BLOG_PATH, page);
export const categoryPath = (slug: string, page = 1) => withPage(`/blog/category/${slug}/`, page);
export const tagPath = (slug: string, page = 1) => withPage(`/blog/tag/${slug}/`, page);
export const authorPath = (slug: string, page = 1) => withPage(`/author/${slug}/`, page);
