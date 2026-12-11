import type { Metadata } from "next";
import { preload } from "react-dom";
import "./site.css";
import { siteDescription, siteName, siteTitle, siteUrl, socialLinks } from "@/lib/site";
import { ScrollReset } from "@/components/ScrollReset";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import { industries, oneLiner, tagline } from "@/lib/media";

const shareDescription = `${oneLiner} Podcasts, interviews, story series and explainers on your own channels and on Buzzly’s industry channels.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s | Buzzly Media" },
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
      slogan: tagline,
      ...(socialLinks.length ? { sameAs: socialLinks } : {}),
      contactPoint: { "@type": "ContactPoint", contactType: "sales", url: `${siteUrl}/contact`, availableLanguage: ["en"] },
      address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" },
      areaServed: "IN",
      knowsAbout: ["Business content", "Content distribution", "Founder personal branding", "Podcasts and video programs", "Social media management", "Healthcare marketing", "Real estate marketing", "Restaurant marketing"],
      subOrganization: industries.map(industry => ({ "@type": "Organization", "@id": `${siteUrl}/industries/${industry.slug}#organization`, name: industry.name, url: `${siteUrl}/industries/${industry.slug}` })),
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

const fonts = ["geist-latin", "instrument-serif-italic-latin"];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // One preload hint per critical font (React dedupes these; <link> tags were emitted twice).
  for (const font of fonts) preload(`/fonts/${font}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <html lang="en" suppressHydrationWarning><head>
    {/* Picks light or dark before first paint (Auto: dark 6 PM–6 AM on the visitor's clock). */}
    <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
    {/* Owner decision: a browser refresh on any interior page returns to the homepage (so the site always re-enters through the intro). Fresh loads and in-app navigation are untouched; otherwise start at the top unless a #hash targets a section. */}
    <script dangerouslySetInnerHTML={{ __html: "(function(){try{if('scrollRestoration' in history){history.scrollRestoration='manual';}var nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};var isReload=nav.type==='reload'||(window.performance&&window.performance.navigation&&window.performance.navigation.type===1);if(isReload&&window.location.pathname!=='/'&&!/^\\/(admin|portal)(\\/|$)/.test(window.location.pathname)){window.location.replace('/');return;}if(!window.location.hash){window.scrollTo(0,0);window.addEventListener('load',function(){window.scrollTo(0,0);});}}catch(e){}})();" }} />
    {/* Enables scroll-reveal styles only when JavaScript runs; content stays visible otherwise. */}
    <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
  </head><body><ScrollReset />{children}</body></html>;
}
