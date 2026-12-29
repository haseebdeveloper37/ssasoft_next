import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Globe, Handshake, Scale } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import LegalPage from "@/components/legal/LegalPage";
import TermsContent, { termsSections } from "@/components/legal/TermsContent";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const SEO = {
  title: "Terms of Service",
  description:
    "Read the terms that govern your use of ssasoft.com, including how our services are contracted, acceptable use, intellectual property and liability.",
  path: "/terms-of-service/",
};

const highlights = [
  { icon: FileText, title: "Information, not an offer", text: "The website explains our services. Projects start only with a signed agreement." },
  { icon: Handshake, title: "Your contract comes first", text: "A signed client agreement overrides these terms for the services it covers." },
  { icon: Globe, title: "Use it fairly", text: "No hacking, scraping, spam or copying our content for commercial use." },
  { icon: Scale, title: "Michigan law applies", text: "Disputes are handled under Michigan law in Michigan courts." },
];

export const metadata: Metadata = pageMetadata(SEO);

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ ...SEO, crumbs: [{ name: "Home", path: "/" }, { name: "Terms of Service", path: SEO.path }] })} />
      <LegalPage
        label="Terms of Service"
        heading={<>Terms of <span>Service</span></>}
        lead="These terms explain the rules for using the SSA Soft website and how our services are agreed. We have kept them as clear and short as we can."
        lastUpdated="December 29, 2026"
        readingTime="5 min"
        highlights={highlights}
        sections={termsSections}
        contactTitle="Questions about this agreement?"
        contactAction={<Link className="legal-btn legal-btn--ghost" href="/privacy-policy/">Privacy Policy</Link>}
      >
        <TermsContent />
      </LegalPage>
    </>
  );
}
