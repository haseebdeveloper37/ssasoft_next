import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";

const SEO = {
  title: "Our Services",
  description:
    "Technology services built around your business goals: AI, web, mobile, custom software, ecommerce, design, marketing, consulting and staff augmentation.",
  path: "/services/",
};

export const metadata: Metadata = pageMetadata(SEO);

export default function ServicesPage() {
  return (
    <main className="services-page">
      <JsonLd data={webPageJsonLd({ ...SEO, type: "CollectionPage", crumbs: [{ name: "Home", path: "/" }, { name: "Services", path: SEO.path }] })} />
      <ServicesHero />
      <ServicesGrid />
    </main>
  );
}
