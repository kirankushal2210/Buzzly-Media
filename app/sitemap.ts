import type { MetadataRoute } from "next";
import { industries } from "@/lib/media";
import { siteUrl } from "@/lib/site";
import { playbooks } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") =>
    ({ url: `${siteUrl}${path}`, lastModified, changeFrequency, priority });

  return [
    page("", 1, "weekly"),
    page("/what-we-do", 0.9),
    page("/industries", 0.9),
    ...industries.map(industry => page(`/industries/${industry.slug}`, 0.8)),
    page("/founders", 0.8),
    page("/work", 0.7),
    page("/contact", 0.9),
    page("/insights", 0.6, "weekly"),
    ...playbooks.map(playbook => page(`/insights/${playbook.slug}`, 0.5)),
    page("/careers", 0.5),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
