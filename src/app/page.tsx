import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { inter } from "@/lib/fonts";
import HeroV2 from "@/components/home-v2/HeroV2";
import TrustedBy from "@/components/home-v2/TrustedBy";
import AboutV2 from "@/components/home-v2/AboutV2";
import GrowthProblem from "@/components/home-v2/GrowthProblem";
import ServicesV2 from "@/components/home-v2/ServicesV2";
import ProcessV2 from "@/components/home-v2/ProcessV2";
import IndustriesV2 from "@/components/home-v2/IndustriesV2";
import EngagementModels from "@/components/home-v2/EngagementModels";
import TechStack from "@/components/home-v2/TechStack";
import WhyChooseV2 from "@/components/home-v2/WhyChooseV2";
import FinalCta from "@/components/home-v2/FinalCta";

// Matches the Rank Math settings for the WordPress homepage.
const SEO = {
  title: "AI-First Software Development Company | SSA Soft",
  description:
    "SSA Soft is a Software Development Company delivering custom software, AI solutions, web platforms, and mobile apps. Let's discuss your project.",
  path: "/",
};

export const metadata: Metadata = pageMetadata(SEO);

export default function Home() {
  return (
    <main className={`hv2 ${inter.variable}`}>
      <JsonLd data={webPageJsonLd({ ...SEO, type: "WebPage" })} />
      <HeroV2 />
      <TrustedBy />
      <AboutV2 />
      <GrowthProblem />
      <ServicesV2 />
      <ProcessV2 />
      <IndustriesV2 />
      <EngagementModels />
      <TechStack />
      <WhyChooseV2 />
      <FinalCta />
    </main>
  );
}
