import type { Metadata } from "next";
import { Nunito, Poppins, Roboto } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteChrome from "@/components/layout/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/seo";
import "./globals.css";
const poppins = Poppins({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-heading" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400","500","700"], variable: "--font-body" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-menu" });
// Defaults for any page that does not set its own metadata (pages normally use pageMetadata() from @/lib/seo).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "SSA Soft | Digital Development Company", template: "%s | SSA Soft" },
  description: "SSA Soft delivers scalable, intelligent AI, software, mobile and web solutions.",
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [DEFAULT_OG_IMAGE.url] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${poppins.variable} ${roboto.variable} ${nunito.variable}`}><body><JsonLd data={siteJsonLd} /><SiteChrome header={<Header />} footer={<Footer />}>{children}</SiteChrome></body></html>);
}
