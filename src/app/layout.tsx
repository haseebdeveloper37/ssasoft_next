import type { Metadata } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteChrome from "@/components/layout/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/seo";
import "./globals.css";
// Fonts are bundled in src/app/fonts/ (Latin subset from Google Fonts) instead of next/font/google,
// so building never depends on reaching Google: some build servers (e.g. Hostinger) can't.
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-latin-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-latin-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});
const roboto = localFont({ src: "./fonts/roboto-latin-variable.woff2", weight: "400 700", variable: "--font-body", display: "swap" });
const nunito = localFont({ src: "./fonts/nunito-latin-variable.woff2", weight: "400 700", variable: "--font-menu", display: "swap" });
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
