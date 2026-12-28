import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";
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
  // Google Search Console ownership tokens, the same two meta tags the WordPress site has.
  verification: {
    google: ["2C4sI4gY_kN8kpNMwsWh0wbVZcFcWDHTfxlrkBG9x_8", "a5ZwKctLO1rqrrXsuMjbZExSjXq6uP-9l6ckP3DRFpg"],
  },
};
// CookieYes consent banner. beforeInteractive puts it in the initial HTML so it runs before any other client script,
// which lets it block tracking until the visitor consents. Empty NEXT_PUBLIC_COOKIEYES_SCRIPT_URL (build time): no banner.
const COOKIEYES_SCRIPT_URL = process.env.NEXT_PUBLIC_COOKIEYES_SCRIPT_URL ?? "";
// Google Tag Manager container (GA4 is configured inside it). Empty NEXT_PUBLIC_GTM_ID (build time): no GTM.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
// Google Consent Mode v2 defaults, set before CookieYes and GTM load. Same settings as the CookieYes WordPress plugin on
// the live site: everything but strictly necessary storage is denied until the visitor chooses. CookieYes then sends
// gtag("consent", "update") when they do; a returning visitor's saved choice (cookieyes-consent cookie) is applied here.
const CONSENT_DEFAULTS = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag("set","ads_data_redaction",true);gtag("set","url_passthrough",false);
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",functionality_storage:"denied",personalization_storage:"denied",security_storage:"granted",wait_for_update:2000});
(function(){var m=document.cookie.match(/(?:^|; )cookieyes-consent=([^;]*)/);if(!m)return;var c={};decodeURIComponent(m[1]).split(",").forEach(function(p){var kv=p.split(":");c[kv[0]]=kv[1]==="yes"?"granted":"denied";});
if(!c.analytics)return;gtag("consent","update",{ad_storage:c.advertisement,ad_user_data:c.advertisement,ad_personalization:c.advertisement,analytics_storage:c.analytics,functionality_storage:c.functional,personalization_storage:c.functional,security_storage:"granted"});})();`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${roboto.variable} ${nunito.variable}`}>
      <body>
        {GTM_ID && <Script id="consent-mode-defaults" strategy="beforeInteractive">{CONSENT_DEFAULTS}</Script>}
        {COOKIEYES_SCRIPT_URL && <Script id="cookieyes" src={COOKIEYES_SCRIPT_URL} strategy="beforeInteractive" />}
        <JsonLd data={siteJsonLd} />
        <SiteChrome header={<Header />} footer={<Footer />}>{children}</SiteChrome>
        {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      </body>
    </html>
  );
}
