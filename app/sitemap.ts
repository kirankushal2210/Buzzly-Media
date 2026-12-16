import {approvedProjects} from "@/lib/projects";
import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { siteUrl } from "@/lib/site";
import { playbooks } from "@/data/insights";
import { scenePath, scenes } from "@/lib/scenes";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") =>
    ({ url: `${siteUrl}${path}`, lastModified, changeFrequency, priority });

  return [
    page("", 1, "weekly"),
    ...scenes.map(scene => page(scenePath(scene), 0.8)),
    ...approvedProjects.filter(p=>p.story).map(p=>page("/work/"+p.slug,0.8)),
    page("/work", 0.9, "weekly"),
    page("/clients", 0.8),
    page("/services", 0.8),
    page("/about", 0.7),
    ...industries.map(item=>page("/"+item.slug,0.9)),
    page("/contact", 0.9),
    page("/insights", 0.7, "weekly"),
    ...playbooks.map(playbook => page(`/insights/${playbook.slug}`, 0.6)),
    page("/careers", 0.5),
    page("/team", 0.5),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
