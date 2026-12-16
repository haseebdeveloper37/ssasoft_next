import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import AiServicePage from "@/components/services/ai-development/AiServicePage";
import GenericServicePage from "@/components/services/GenericServicePage";
import { aiPageMetadata, digitalMarketingSubPages } from "@/lib/ai-pages";
import { servicePages } from "@/lib/servicePages";

type Params = { sub: string };

const PREFIX = "/services/digital-marketing/";
const hrefFor = (sub: string) => `${PREFIX}${sub}/`;

export const dynamicParams = false;

// Every Digital Marketing sub-service in the menu/services grid, plus any page with content.
// Slugs without content in src/lib/ai-pages yet fall back to the generic service page.
export function generateStaticParams(): Params[] {
  const subs = new Set(Object.keys(digitalMarketingSubPages));
  for (const href of servicePages.keys()) {
    const rest = href.startsWith(PREFIX) ? href.slice(PREFIX.length).replace(/\/$/, "") : "";
    if (rest && !rest.includes("/")) subs.add(rest);
  }
  return [...subs].map((sub) => ({ sub }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { sub } = await params;
  const content = digitalMarketingSubPages[sub];
  if (content) return aiPageMetadata(content);
  const page = servicePages.get(hrefFor(sub));
  // Placeholder pages (no content yet) are kept out of search results until they are built.
  return page
    ? pageMetadata({ title: page.title, description: page.description ?? `${page.title} from SSA Soft.`, path: hrefFor(sub), noIndex: true })
    : {};
}

export default async function DigitalMarketingSubServicePage({ params }: { params: Promise<Params> }) {
  const { sub } = await params;
  const content = digitalMarketingSubPages[sub];
  if (content) return <AiServicePage content={content} />;
  const page = servicePages.get(hrefFor(sub));
  if (!page) notFound();
  return <GenericServicePage title={page.title} description={page.description} />;
}
