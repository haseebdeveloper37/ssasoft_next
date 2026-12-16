import localFont from "next/font/local";

// Font for the redesigned pages (home v2, contact). Exposed as the CSS variable --font-hv2.
// Bundled locally (Latin subset) so the build never needs to reach Google Fonts.
export const inter = localFont({ src: "../app/fonts/inter-latin-variable.woff2", weight: "400 700", variable: "--font-hv2", display: "swap" });
