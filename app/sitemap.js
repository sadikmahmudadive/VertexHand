import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { LABS_TOOLS_CATALOG, slugify } from "@/lib/catalog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vertexhand.com";

export default function sitemap() {
  const now = new Date();
  const entries = [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/suite`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
  ];

  for (const p of DEFAULT_CONTENT.projects.items || []) {
    entries.push({
      url: `${SITE_URL}/products/${p.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }
  for (const s of DEFAULT_CONTENT.services.items || []) {
    entries.push({
      url: `${SITE_URL}/capabilities/${slugify(s.title)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }
  for (const ind of DEFAULT_CONTENT.industries.items || []) {
    entries.push({
      url: `${SITE_URL}/industries/${slugify(ind.name)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }
  for (const tool of LABS_TOOLS_CATALOG) {
    entries.push({
      url: `${SITE_URL}/labs/${tool.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }
  for (const art of DEFAULT_CONTENT.labs.insights || []) {
    entries.push({
      url: `${SITE_URL}/labs/${art.id || slugify(art.title)}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
