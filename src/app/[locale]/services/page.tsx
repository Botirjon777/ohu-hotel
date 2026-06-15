import GeneralServicesView from "@/features/services/GeneralServicesView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Services & Amenities",
    description:
      "Discover our premium leisure services at Safir Hotel Fergana. Indulge in our heated indoor pool, relax in our traditional steam spa hammam, or enjoy exquisite dining at our residents-only Gastrobar.",
    openGraph: {
      title: "Services & Amenities | Safir Hotel Fergana",
      description:
        "Discover our premium leisure services at Safir Hotel Fergana. Indulge in our heated indoor pool, relax in our traditional steam spa hammam, or enjoy exquisite dining at our residents-only Gastrobar.",
      url: locale === "uz" ? "https://safirhotel.uz/services" : `https://safirhotel.uz/${locale}/services`,
      images: [
        {
          url: "/images/hotel/general/restaurant.webp",
          width: 1200,
          height: 630,
          alt: "Safir Hotel premium services, Fergana",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Services & Amenities | Safir Hotel Fergana",
      description:
        "Discover our premium leisure services at Safir Hotel Fergana. Indulge in our heated indoor pool, relax in our traditional steam spa hammam, or enjoy exquisite dining at our residents-only Gastrobar.",
      images: ["/images/hotel/general/restaurant.webp"],
    },
    alternates: buildAlternates("/services", locale),
  };
}

export default function ServicesPage() {
  return <GeneralServicesView />;
}
