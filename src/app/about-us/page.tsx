import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import AboutBreadcrumb from "@/components/about-us/AboutBreadcrumb";
import AboutCompanySection from "@/components/about-us/AboutCompanySection";
import AboutExpertiseSection from "@/components/about-us/AboutExpertiseSection";
import AboutFeaturedServices from "@/components/about-us/AboutFeaturedServices";
import AboutProcessSection from "@/components/about-us/AboutProcessSection";
import AboutPurposeSection from "@/components/about-us/AboutPurposeSection";
import AboutTechnologies from "@/components/about-us/AboutTechnologies";
import AboutStatsSection from "@/components/about-us/AboutStatsSection";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about SSA Soft, a provider of IT consultancy and software development services.",
  path: "/about-us/",
});

export default function AboutUsPage() {
  return (
    <main className="about-page">
      <AboutBreadcrumb />
      <AboutCompanySection />
      <AboutStatsSection />
      <AboutPurposeSection />
      <AboutExpertiseSection />
      <AboutProcessSection />
      <AboutFeaturedServices />
      <AboutTechnologies />
    </main>
  );
}
