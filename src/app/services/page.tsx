import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";

export const metadata: Metadata = pageMetadata({
  title: "Our Services",
  description:
    "Technology services built around your business goals: AI, web, mobile, custom software, ecommerce, design, marketing, consulting and staff augmentation.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <main className="services-page">
      <ServicesHero />
      <ServicesGrid />
    </main>
  );
}
