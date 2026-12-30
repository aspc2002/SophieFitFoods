import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WaitlistPopup } from "@/components/WaitlistPopup";
import { JsonLd } from "@/components/ui";
import { site } from "@/content/site";
import { absolute, pageMeta } from "@/lib/metadata";
import "./globals.css";

const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-wght-normal.woff2", style: "normal" },
    { path: "../fonts/playfair-display-latin-wght-italic.woff2", style: "italic" },
  ],
  weight: "400 900",
  variable: "--font-playfair",
  display: "swap",
});
const dmSans = localFont({
  src: "../fonts/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMeta({ title: `${site.name}: eating well after 40`, description: site.description, path: "/" }),
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#faf8f2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 rounded-md bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <CookieConsent />
        <WaitlistPopup />
        {/* Cloudflare Web Analytics: counts visits without cookies. The token is public. */}
        {process.env.NODE_ENV === "production" && (
          <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "cf397f8709034f83b7eee2e381a48fc3"}' />
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              { "@type": "Organization", "@id": `${absolute("/")}#organization`, name: site.name, alternateName: site.alternateNames, founder: { "@type": "Person", name: "Sophie", url: absolute("/about") }, url: absolute("/"), description: site.description, logo: `${absolute("/icon.svg")}`, sameAs: site.social.map((s) => s.url).filter(Boolean) },
              { "@type": "WebSite", name: site.name, alternateName: site.alternateNames, url: absolute("/"), inLanguage: "en-GB", publisher: { "@id": `${absolute("/")}#organization` } },
            ],
          }}
        />
      </body>
    </html>
  );
}
