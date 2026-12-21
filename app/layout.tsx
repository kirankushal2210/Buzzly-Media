import type { Metadata } from "next";
import { preload } from "react-dom";
import "./globals.css";
import "./prototype.css";
import "./interior.css";
import "./clients.css";
import "./companies.css";
import "./services.css";
import "./about.css";
import "./careers.css";
import "./company-detail.css";
import "./design-match.css";
import "./react-sections.css";
import "./ui.css";
import "./lead.css";
import "./growth.css";
import "./theme.css";
import "./motion.css";
import { siteDescription, siteName, siteTitle, siteUrl, socialLinks } from "@/lib/site";
import { ScrollReset } from "@/components/ScrollReset";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./v3.css";

const shareDescription = siteDescription;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Buzzly" },
  description: siteDescription,
  openGraph: { title: siteTitle, description: shareDescription, type: "website", siteName, url: siteUrl, locale: "en_US" },
  twitter: { card: "summary_large_image", title: siteTitle, description: shareDescription },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      alternateName: "Buzzly Media",
      url: siteUrl,
      logo: { "@type": "ImageObject", url: `${siteUrl}/logo/buzzly-logo-card.png`, width: 270, height: 265 },
      image: `${siteUrl}/opengraph-image`,
      description: siteDescription,
      slogan: "We build brands through content.",
      ...(socialLinks.length ? { sameAs: socialLinks } : {}),
      contactPoint: { "@type": "ContactPoint", contactType: "sales", url: `${siteUrl}/contact`, availableLanguage: ["en"] },
      address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
      areaServed: "IN",
      knowsAbout: ["Content production", "Social media management", "Content distribution"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

const fonts = ["inter-latin", "anek-telugu-telugu"];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // One preload hint per critical font (React dedupes these; <link> tags were emitted twice).
  for (const font of fonts) preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <html lang="en" suppressHydrationWarning><head>
    {/* Picks light or dark before first paint (Auto: dark 6 PM–6 AM on the visitor's clock). */}
    <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
    {/* Only the previous homepage, the portal and admin still follow light/dark; every other page is dark by design. */}
    <script dangerouslySetInnerHTML={{ __html: "if(!/^\\/(v3|portal|admin)(\\/|$)/.test(location.pathname))document.documentElement.dataset.theme='dark'" }} />
    <script dangerouslySetInnerHTML={{ __html: "(function(){try{if('scrollRestoration' in history){history.scrollRestoration='manual';}if(!window.location.hash){window.scrollTo(0,0);window.addEventListener('load',function(){window.scrollTo(0,0);});}}catch(e){}})();" }} />
    {/* Enables scroll-reveal styles only when JavaScript runs; content stays visible otherwise. */}
    <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
  </head><body><ScrollReset />{children}</body></html>;
}
