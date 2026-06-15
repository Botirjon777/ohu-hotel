import NewsView from "@/features/news/NewsView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "News & Events",
    description:
      "Stay updated with the latest news, announcements, special offers, and certifications at Safir Hotel Fergana.",
    openGraph: {
      title: "News & Events | Safir Hotel Fergana",
      description:
        "Stay updated with the latest news, announcements, special offers, and certifications at Safir Hotel Fergana.",
      url: locale === "uz" ? "https://safirhotel.uz/news" : `https://safirhotel.uz/${locale}/news`,
      images: [
        {
          url: "/news/safir-news-3.png",
          width: 1200,
          height: 630,
          alt: "Safir Hotel News & Events",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "News & Events | Safir Hotel Fergana",
      description:
        "Stay updated with the latest news, announcements, special offers, and certifications at Safir Hotel Fergana.",
      images: ["/news/safir-news-3.png"],
    },
    alternates: buildAlternates("/news", locale),
  };
}

export default function NewsPage() {
  return <NewsView />;
}
