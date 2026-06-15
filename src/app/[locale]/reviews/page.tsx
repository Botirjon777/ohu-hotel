import ReviewsView from "@/features/reviews/ReviewsView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Guest Reviews & Ratings",
    description:
      "Read verified reviews from guests who stayed at Safir Hotel Fergana. See our guest ratings for staff service, room cleanliness, location, comfort, and value.",
    openGraph: {
      title: "Guest Reviews & Ratings | Safir Hotel Fergana",
      description:
        "Read verified reviews from guests who stayed at Safir Hotel Fergana. See our guest ratings for staff service, room cleanliness, location, comfort, and value.",
      url: locale === "uz" ? "https://safirhotel.uz/reviews" : `https://safirhotel.uz/${locale}/reviews`,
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
      title: "Guest Reviews & Ratings | Safir Hotel Fergana",
      description:
        "Read verified reviews from guests who stayed at Safir Hotel Fergana. See our guest ratings for staff service, room cleanliness, location, comfort, and value.",
      images: ["/images/hotel/general/hotel-day.webp"],
    },
    alternates: buildAlternates("/reviews", locale),
  };
}

export default function ReviewsPage() {
  return <ReviewsView />;
}
