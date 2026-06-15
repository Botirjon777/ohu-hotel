import HomeView from "@/features/home/HomeView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Safir Hotel Fergana — Luxury Hotel in Fergana, Uzbekistan | Гостиница в Фергане",
    description:
      "Experience absolute comfort and premium service at Safir Hotel in Fergana. Book luxurious suites, enjoy our heated indoor pool, and indulge in refined dining.",
    openGraph: {
      title: "Safir Hotel Fergana — Luxury Hotel in Fergana, Uzbekistan",
      description:
        "Experience absolute comfort and premium service at Safir Hotel in Fergana. Book luxurious suites, enjoy our heated indoor pool, and indulge in refined dining.",
      url: locale === "uz" ? "https://safirhotel.uz" : `https://safirhotel.uz/${locale}`,
      images: [
        {
          url: "/images/hotel/general/hotel-day.webp",
          width: 1200,
          height: 630,
          alt: "Safir Hotel Fergana Exterior View",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Safir Hotel Fergana — Luxury Hotel in Fergana, Uzbekistan",
      description:
        "Experience absolute comfort and premium service at Safir Hotel in Fergana. Book luxurious suites, enjoy our heated indoor pool, and indulge in refined dining.",
      images: ["/images/hotel/general/hotel-day.webp"],
    },
    alternates: buildAlternates("", locale),
  };
}

export default function Home() {
  return <HomeView />;
}
