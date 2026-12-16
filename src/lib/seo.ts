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

/** Organization + WebSite structured data, rendered once in the root layout. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/images/ssasoft-logo.webp`,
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
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

type Crumb = { name: string; path: string };

/** BreadcrumbList structured data for a page; crumbs run from the homepage down to the page itself. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

/** Service structured data, provided by the Organization defined in siteJsonLd. */
export function serviceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    serviceType: name,
    areaServed: "Worldwide",
    provider: { "@id": `${SITE_URL}/#organization` },
  };
}
