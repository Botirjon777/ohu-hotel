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
      url: `https://ohuhotel.uz/${locale}/reviews`,
      images: [
        {
          url: "/images/hotel/general/ohu-hotel.webp",
          width: 1200,
          height: 630,
          alt: "Ohu Palace Hotel Guest Reviews",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("reviewsTitle"),
      description: t("reviewsDesc"),
      images: ["/images/hotel/general/ohu-hotel.webp"],
    },
    alternates: buildAlternates("/reviews", locale),
  };
}

const reviewsJsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Ohu Palace Hotel Fergana",
  url: "https://ohuhotel.uz/reviews",
  image: "https://ohuhotel.uz/images/hotel/general/ohu-hotel.webp",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "120",
    bestRating: "5",
  },
  // Review profiles where guests can read and write reviews
  // TODO: add Ohu Palace Hotel's Google/Yandex/Tripadvisor profiles when they exist
  sameAs: ["https://www.instagram.com/ohu_hotel/"],
};

export default function ReviewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsJsonLd) }}
      />
      <ReviewsView />
    </>
  );
}
