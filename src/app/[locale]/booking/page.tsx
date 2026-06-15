import BookingView from "@/features/booking/BookingView";
import { Suspense } from "react";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Book Your Stay — Safir Hotel Fergana",
    description:
      "Secure online booking at Safir Hotel Fergana. Check real-time room availability, best rates, and exclusive booking benefits on our official site.",
    openGraph: {
      title: "Book Your Stay | Safir Hotel Fergana",
      description:
        "Secure online booking at Safir Hotel Fergana. Check real-time room availability, best rates, and exclusive booking benefits on our official site.",
      url: locale === "uz" ? "https://safirhotel.uz/booking" : `https://safirhotel.uz/${locale}/booking`,
      images: [
        {
          url: "/images/hotel/general/hotel-day.webp",
          width: 1200,
          height: 630,
          alt: "Safir Hotel Online Booking",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Book Your Stay | Safir Hotel Fergana",
      description:
        "Secure online booking at Safir Hotel Fergana. Check real-time room availability, best rates, and exclusive booking benefits on our official site.",
      images: ["/images/hotel/general/hotel-day.webp"],
    },
    alternates: buildAlternates("/booking", locale),
  };
}

export default function BookingPage() {
  return (
    <Suspense fallback={null}>
      <BookingView />
    </Suspense>
  );
}
