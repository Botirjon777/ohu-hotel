import RoomsView from "@/features/rooms/RoomsView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Luxury Rooms & Suites",
    description:
      "Explore our collection of 63 premium rooms and suites at Safir Hotel Fergana. Each featuring individual climate control, orthopedic bedding, high-speed Wi-Fi, and sophisticated design.",
    openGraph: {
      title: "Luxury Rooms & Suites | Safir Hotel Fergana",
      description:
        "Explore our collection of 63 premium rooms and suites at Safir Hotel Fergana. Each featuring individual climate control, orthopedic bedding, high-speed Wi-Fi, and sophisticated design.",
      url: locale === "uz" ? "https://safirhotel.uz/rooms" : `https://safirhotel.uz/${locale}/rooms`,
      images: [
        {
          url: "/images/hotel/rooms/lux/king/2.jpg",
          width: 1200,
          height: 630,
          alt: "Deluxe King Room at Safir Hotel, Fergana",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Luxury Rooms & Suites | Safir Hotel Fergana",
      description:
        "Explore our collection of 63 premium rooms and suites at Safir Hotel Fergana. Each featuring individual climate control, orthopedic bedding, high-speed Wi-Fi, and sophisticated design.",
      images: ["/images/hotel/rooms/lux/king/2.jpg"],
    },
    alternates: buildAlternates("/rooms", locale),
  };
}

export default function RoomsPage() {
  return <RoomsView />;
}
