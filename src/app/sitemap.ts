import type { MetadataRoute } from "next";
import { site, projects } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const routes = ["", "/projects", "/creative", "/services", "/about", "/contact"];
  const now = new Date();
  return [
    ...routes.map(path => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: path === "" ? "weekly" as const : "monthly" as const, priority: path === "" ? 1 : path === "/projects" || path === "/creative" ? 0.8 : 0.65 })),
    ...projects.map(project => ({ url: `${site.url}/projects/${project.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 }))
  ];
}
