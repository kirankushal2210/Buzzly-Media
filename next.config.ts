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
  // Buzzly gives no refunds and takes no payments on the site, so the old refund policy page is gone; old links land on the homepage.
  async redirects() {
    return [{source:"/companies",destination:"/#verticals",permanent:true}, ...["companies","work"].flatMap(base=>["de-food-kampney","buzzly-health","buzzly-properties"].map((slug,index)=>({source:"/"+base+"/"+slug,destination:["/food","/health","/properties"][index],permanent:true}))), { source: "/refund", destination: "/", permanent: true }, { source: "/v4", destination: "/", permanent: false }];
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
