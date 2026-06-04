import type { MetadataRoute } from "next";
import { newsItems } from "@/lib/data";

const BASE_URL = "https://safirhotel.uz";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date("2026-01-01"), changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about`, lastModified: new Date("2025-09-01"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/rooms`, lastModified: new Date("2025-09-01"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/gallery`, lastModified: new Date("2025-09-01"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/services`, lastModified: new Date("2025-09-01"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/services/gastrobar`, lastModified: new Date("2025-09-01"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/services/spa`, lastModified: new Date("2025-09-01"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/services/meetings`, lastModified: new Date("2025-09-01"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/news`, lastModified: new Date("2026-01-01"), changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE_URL}/booking`, lastModified: new Date("2025-09-01"), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/contacts`, lastModified: new Date("2025-09-01"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/reviews`, lastModified: new Date("2025-09-01"), changeFrequency: "weekly", priority: 0.6 },
  ];

  const newsRoutes: MetadataRoute.Sitemap = newsItems.map((item) => ({
    url: `${BASE_URL}/news/${item.id}`,
    lastModified: new Date(item.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...newsRoutes];
}
