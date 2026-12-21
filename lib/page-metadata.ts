import type { Metadata } from "next";
import { siteName, siteUrl } from "./site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = new URL(path, siteUrl).href;
  const images = [new URL("/opengraph-image", siteUrl).href];
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images, siteName, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
