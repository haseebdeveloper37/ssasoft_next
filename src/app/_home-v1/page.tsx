import HeroBanner from "@/components/home/HeroBanner";
import ExpertiseSection from "@/components/home/ExpertiseSection";
import TechnologySection from "@/components/home/TechnologySection";
import ServicesSection from "@/components/home/ServicesSection";
import WhySsaSoft from "@/components/home/WhySsaSoft";
import ContactSection from "@/components/home/ContactSection";
import type { Metadata } from "next";

// Backup of the previous homepage. The "_" folder prefix keeps it out of the routes (no public URL);
// rename the folder back to "home-v1" to preview it again.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function HomeV1() {
  return (
    <main>
      <HeroBanner />
      <ExpertiseSection />
      <WhySsaSoft />
      <ServicesSection />
      <TechnologySection />
      <ContactSection />
    </main>
  );
}
