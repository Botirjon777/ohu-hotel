import ReviewsView from "@/features/reviews/ReviewsView";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    title: t("reviewsTitle"),
    description: t("reviewsDesc"),
    openGraph: {
      title: t("reviewsTitle"),
      description: t("reviewsDesc"),
      url: `https://safirhotel.uz/${locale}/reviews`,
      images: [
        {
          url: "/images/hotel/general/hotel-day.webp",
          width: 1200,
          height: 630,
          alt: "Safir Hotel Guest Reviews",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("reviewsTitle"),
      description: t("reviewsDesc"),
      images: ["/images/hotel/general/hotel-day.webp"],
    },
    alternates: buildAlternates("/reviews", locale),
  };
}

export default function ReviewsPage() {
  return <ReviewsView />;
}
