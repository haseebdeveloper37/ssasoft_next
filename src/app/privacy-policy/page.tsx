import type { Metadata } from "next";
import { Cookie, FileText, ShieldCheck, UserRound } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import CookieSettingsButton from "@/components/layout/CookieSettingsButton";
import LegalPage from "@/components/legal/LegalPage";
import PrivacyContent, { privacySections } from "@/components/legal/PrivacyContent";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const SEO = {
  title: "Privacy Policy",
  description:
    "Read how SSA Soft collects, uses, shares and protects personal information on ssasoft.com, how cookies work, and how to exercise your privacy rights.",
  path: "/privacy-policy/",
};

const highlights = [
  { icon: FileText, title: "We collect what you send us", text: "Contact form details, emails and applications, plus basic website usage data." },
  { icon: Cookie, title: "Analytics only with consent", text: "Analytics and advertising cookies stay off until you accept them." },
  { icon: ShieldCheck, title: "We never sell your data", text: "We share information only with providers that help us run our business." },
  { icon: UserRound, title: "You stay in control", text: "Ask to access, correct or delete your data at any time." },
];

export const metadata: Metadata = pageMetadata(SEO);

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ ...SEO, crumbs: [{ name: "Home", path: "/" }, { name: "Privacy Policy", path: SEO.path }] })} />
      <LegalPage
        label="Privacy Policy"
        heading={<>Privacy <span>Policy</span></>}
        lead="Your trust matters to us. This policy explains, in plain language, what information SSA Soft collects when you use our website or contact us, why we collect it, and the choices you have."
        lastUpdated="December 29, 2026"
        readingTime="8 min"
        highlights={highlights}
        sections={privacySections}
        contactTitle="Questions about this policy?"
        contactAction={<CookieSettingsButton className="legal-btn legal-btn--ghost" />}
      >
        <PrivacyContent />
      </LegalPage>
    </>
  );
}
