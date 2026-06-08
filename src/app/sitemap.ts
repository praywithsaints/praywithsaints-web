import type { MetadataRoute } from "next";
import { ROUTES, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
  ];
  for (const r of ROUTES) {
    if (r.index === false) continue; // skip placeholder / utility pages
    entries.push({
      url: `${SITE.url}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency ?? "monthly",
      priority: r.priority ?? 0.8,
    });
  }
  return entries;
}
