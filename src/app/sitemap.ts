import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [{ url: siteUrl, changeFrequency: "monthly" as const, priority: 1 }];
  const projectPages = projects.map((p) => ({
    url: `${siteUrl}/proyectos/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));
  return [...pages, ...projectPages];
}
