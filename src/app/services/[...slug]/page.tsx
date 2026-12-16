import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import GenericServicePage from "@/components/services/GenericServicePage";
import { servicePages } from "@/lib/servicePages";

type Params = { slug: string[] };

const hrefFor = (slug: string[]) => `/services/${slug.join("/")}/`;

// /services/ai-development/ and /services/custom-software-development/ (and their children) have their own routes.
const hasOwnRoute = (href: string) =>
  href.startsWith("/services/ai-development/") || href.startsWith("/services/custom-software-development/") ||
  href.startsWith("/services/mobile-app-development/") ||
  href.startsWith("/services/web-development/") || href.startsWith("/services/ecommerce-development/") ||
  href.startsWith("/services/digital-marketing/");

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return [...servicePages.keys()].filter((href) => !hasOwnRoute(href)).map((href) => ({
    slug: href.replace(/^\/services\/|\/$/g, "").split("/"),
  }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const page = servicePages.get(hrefFor((await params).slug));
  // Placeholder pages (no content yet) are kept out of search results until they are built.
  return page
    ? pageMetadata({ title: page.title, description: page.description ?? `${page.title} from SSA Soft.`, path: hrefFor((await params).slug), noIndex: true })
    : {};
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const page = servicePages.get(hrefFor((await params).slug));
  if (!page) notFound();
  return <GenericServicePage title={page.title} description={page.description} />;
}
