import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { landingPages, blogPosts } from "./lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-06-08");

  const home = {
    url: `${SITE_URL}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 1,
  };

  const blogIndex = {
    url: `${SITE_URL}/blog`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  };

  const pages = [...landingPages, ...blogPosts].map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: new Date(p.date),
    changeFrequency: p.changeFrequency ?? ("monthly" as const),
    priority: p.priority ?? 0.6,
  }));

  return [home, blogIndex, ...pages];
}
