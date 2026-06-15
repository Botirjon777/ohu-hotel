import type { MetadataRoute } from "next";
import { newsItems } from "@/lib/data";

const BASE = "https://safirhotel.uz";
const locales = ["uz", "ru", "en"] as const;

const staticPaths = [
  { path: "",          priority: 1.0, changeFrequency: "weekly"  as const },
  { path: "/about",    priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/rooms",    priority: 0.9, changeFrequency: "weekly"  as const },
  { path: "/gallery",  priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/services/gastrobar", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/services/spa",       priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/services/meetings",  priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/news",     priority: 0.7, changeFrequency: "weekly"  as const },
  { path: "/booking",  priority: 0.9, changeFrequency: "weekly"  as const },
  { path: "/contacts", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/reviews",  priority: 0.6, changeFrequency: "weekly"  as const },
];

function localeUrl(locale: string, path: string) {
  return locale === "uz" ? `${BASE}${path}` : `${BASE}/${locale}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticPaths.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((locale) => ({
      url: localeUrl(locale, path),
      lastModified: new Date("2026-06-15"),
      changeFrequency,
      priority,
    }))
  );

  const newsEntries: MetadataRoute.Sitemap = newsItems.flatMap((item) =>
    locales.map((locale) => ({
      url: localeUrl(locale, `/news/${item.id}`),
      lastModified: new Date(item.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }))
  );

  return [...staticEntries, ...newsEntries];
}
