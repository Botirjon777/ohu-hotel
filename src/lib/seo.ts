const BASE = "https://safirhotel.uz";

export function buildAlternates(path: string, locale: string) {
  const localePrefix = locale === "uz" ? "" : `/${locale}`;
  return {
    canonical: `${BASE}${localePrefix}${path}`,
    languages: {
      uz: `${BASE}${path}`,
      ru: `${BASE}/ru${path}`,
      en: `${BASE}/en${path}`,
      "x-default": `${BASE}${path}`,
    },
  };
}
