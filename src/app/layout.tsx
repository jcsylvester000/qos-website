/**
 * Root layout: fonts, global metadata, Organization structured data, header and footer.
 * Fonts are self-hosted (next/font/local) to avoid third-party requests and layout shift.
 */
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { organizationSchema } from "@/content/schema";
import { site } from "@/content/site";

const workSans = localFont({ src: "./fonts/work-sans-latin-var.woff2", variable: "--font-work-sans", weight: "100 900", display: "optional" });
// Stand-in for Cubano (brand heading face) until a licensed web font file is supplied.
const heading = localFont({
  src: "./fonts/archivo-black-latin.woff2",
  variable: "--font-heading",
  weight: "400",
  // "optional": the headline never re-paints after the first paint (protects LCP); on a slow first
  // visit the metric-matched fallback is shown and the brand face is used from cache afterwards.
  display: "optional",
  fallback: ["Arial Black", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Product and Application Development`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.legalName,
  openGraph: { siteName: site.legalName, type: "website", locale: "en_PH", url: "/" },
  twitter: { card: "summary_large_image" },
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#b71c22" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${workSans.variable} ${heading.variable}`}>
      <body className="min-h-dvh">
        <JsonLd data={organizationSchema()} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
