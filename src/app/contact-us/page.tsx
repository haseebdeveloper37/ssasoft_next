import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { inter } from "@/lib/fonts";
import PageBreadcrumb from "@/components/layout/PageBreadcrumb";
import ContactMain from "@/components/contact-us/ContactMain";
import ContactLocation from "@/components/contact-us/ContactLocation";
import ContactNextSteps from "@/components/contact-us/ContactNextSteps";
import ContactBooking from "@/components/contact-us/ContactBooking";
import ContactClarity from "@/components/contact-us/ContactClarity";
import { SHOW_WHATSAPP_AND_BOOKING } from "@/components/contact-us/flags";

const SEO = {
  title: "Contact Us",
  description:
    "Contact SSA Soft to discuss your software, AI, web, mobile or cloud project. Share your goals and we'll find the right way forward.",
  path: "/contact-us/",
};

export const metadata: Metadata = pageMetadata(SEO);

export default function ContactUsPage() {
  return (
    <main className={`cu-page ${inter.variable}`}>
      <JsonLd data={webPageJsonLd({ ...SEO, type: "ContactPage", crumbs: [{ name: "Home", path: "/" }, { name: "Contact Us", path: SEO.path }] })} />
      <PageBreadcrumb label="Contact Us" />
      <ContactMain />
      <ContactLocation />
      <ContactNextSteps />
      {SHOW_WHATSAPP_AND_BOOKING && <ContactBooking />}
      <ContactClarity />
    </main>
  );
}
