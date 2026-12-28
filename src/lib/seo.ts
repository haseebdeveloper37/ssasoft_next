import type { Metadata } from "next";

export const SITE_NAME = "SSA Soft";
/**
 * Public address of the site, without a trailing slash. Accepts the setting with or without
 * "https://" (a bare "example.com" becomes "https://example.com") so a typo can't break the build.
 */
export const SITE_URL = normaliseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

function normaliseSiteUrl(raw: string | undefined): string {
  const value = (raw ?? "").trim().replace(/\/+$/, "");
  if (!value) return "https://ssasoft.com";
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid address: "${raw}". Use e.g. https://ssasoft.com`);
  }
}

/** Default social share image (1200×630), used by every page unless it passes its own. */
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "SSA Soft – AI, software, web and mobile development",
};

type PageSeo = {
  /** Page title. Titles that already end with "| SSA Soft" are used as-is; others get the site suffix. */
  title: string;
  description: string;
  /** Site-relative path with trailing slash, e.g. "/about-us/". */
  path: string;
  noIndex?: boolean;
};

const fullTitle = (title: string) => (/\|\s*SSA Soft\s*$/.test(title) ? title : `${title} | ${SITE_NAME}`);

/**
 * Builds a page's metadata: title, description, canonical URL, Open Graph and Twitter card.
 * Next.js replaces (rather than merges) nested objects such as openGraph per page,
 * so every page gets the complete set here.
 */
export function pageMetadata({ title, description, path, noIndex }: PageSeo): Metadata {
  const resolved = fullTitle(title);
  return {
    // absolute: skip the layout's "%s | SSA Soft" template, the suffix is already applied above.
    title: { absolute: resolved },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: resolved,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: resolved,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Shared @id values, so every page's structured data points at the same Organization and WebSite. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Organization + WebSite structured data, rendered once in the root layout. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      legalName: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/images/ssasoft-logo.webp`,
        contentUrl: `${SITE_URL}/images/ssasoft-logo.webp`,
        width: 220,
        height: 102,
        caption: SITE_NAME,
      },
      description:
        "SSA Soft is a digital development company headquartered in the United States, delivering AI, custom software, web, mobile, ecommerce and digital marketing services.",
      email: "contactus@ssasoft.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "21800 Haggerty Road, Suite 111",
        addressLocality: "Northville",
        addressRegion: "MI",
        postalCode: "48167",
        addressCountry: "US",
      },
      sameAs: ["https://www.linkedin.com/company/ssasoft", "https://www.facebook.com/ssasoftllc"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: "en-US",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

type Crumb = { name: string; path: string };

function breadcrumbNode(crumbs: Crumb[], id?: string) {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

/** BreadcrumbList structured data for a page; crumbs run from the homepage down to the page itself. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return { "@context": "https://schema.org", ...breadcrumbNode(crumbs) };
}

type WebPageSeo = {
  /** Schema.org page type: AboutPage, ContactPage and CollectionPage are all kinds of WebPage. */
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  /** Page title, as in the page's metadata ("| SSA Soft" is added when missing). */
  title: string;
  description: string;
  /** Site-relative path with trailing slash, e.g. "/about-us/". */
  path: string;
  /** Breadcrumb trail from the homepage down to this page. Leave out on the homepage. */
  crumbs?: Crumb[];
  /** Extra nodes for the same graph (e.g. a Service), linked to the page through their own @id. */
  extra?: object[];
};

/** @id of a page's WebPage node, for linking other nodes (Service, Article) to the page. */
export const webPageId = (path: string) => `${SITE_URL}${path}#webpage`;

/**
 * WebPage (or AboutPage / ContactPage / CollectionPage) structured data for one page, part of the site's
 * WebSite, with its BreadcrumbList and any extra nodes in the same @graph.
 */
export function webPageJsonLd({ type = "WebPage", title, description, path, crumbs, extra = [] }: WebPageSeo) {
  const url = `${SITE_URL}${path}`;
  const breadcrumbId = `${url}#breadcrumb`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": webPageId(path),
        url,
        name: fullTitle(title),
        description,
        isPartOf: { "@id": WEBSITE_ID },
        ...(path === "/" ? { about: { "@id": ORGANIZATION_ID } } : {}),
        ...(crumbs?.length ? { breadcrumb: { "@id": breadcrumbId } } : {}),
        inLanguage: "en-US",
      },
      ...(crumbs?.length ? [breadcrumbNode(crumbs, breadcrumbId)] : []),
      ...extra,
    ],
  };
}

/** Service node, provided by the Organization defined in siteJsonLd. Pass it to webPageJsonLd's extra. */
export function serviceNode({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    description,
    url: `${SITE_URL}${path}`,
    serviceType: name,
    // Same as the live WordPress site's Service schema.
    areaServed: { "@type": "Country", name: "United States" },
    provider: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: { "@id": webPageId(path) },
  };
}
