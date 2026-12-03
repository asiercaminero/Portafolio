import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { nav, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = nav.map((n) => ({
    url: `${siteUrl}${n.href === "/" ? "" : n.href}`,
    changeFrequency: "monthly" as const,
    priority: n.href === "/" ? 1 : 0.7,
  }));
  const projectPages = projects.map((p) => ({
    url: `${siteUrl}/proyectos/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));
  return [...pages, ...projectPages];
}
