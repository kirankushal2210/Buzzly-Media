import type { NextConfig } from "next";
import { baseHeaders, contentSecurityPolicy } from "./lib/security-headers";

const production = process.env.NODE_ENV === "production";

/**
 * Used by `next build` (Vercel). On Cloudflare the same headers come from
 * worker/index.ts and public/_headers.
 */
const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The local-development CRM database (PGlite) loads its own files at runtime; bundling breaks that.
  serverExternalPackages: ["@electric-sql/pglite"],
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // Old addresses from before the business-media redesign (docs/RESTRUCTURE-PLAN.md) land on their new pages.
  // Buzzly gives no refunds and takes no payments on the site, so /refund goes home.
  async redirects() {
    return [
      { source: "/refund", destination: "/", permanent: true },
      { source: "/services", destination: "/what-we-do", permanent: true },
      { source: "/what-we-do/:slug", destination: "/what-we-do", permanent: true },
      { source: "/about", destination: "/what-we-do", permanent: true },
      { source: "/companies", destination: "/industries", permanent: true },
      { source: "/companies/de-food-kampney", destination: "/industries/food", permanent: true },
      { source: "/companies/buzzly-properties", destination: "/industries/homes", permanent: true },
      { source: "/companies/buzzly-health", destination: "/industries/health", permanent: true },
      { source: "/companies/:slug", destination: "/industries", permanent: true },
      { source: "/clients", destination: "/work", permanent: true },
      { source: "/work/:slug", destination: "/work", permanent: true },
      { source: "/team", destination: "/careers", permanent: true },
    ];
  },
  async headers() {
    const security = Object.entries(baseHeaders).map(([key, value]) => ({ key, value }));
    if (production) {
      security.push(
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      );
    }
    return [
      { source: "/:path*", headers: security },
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

export default nextConfig;
