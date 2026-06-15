import GastrobarView from "@/features/services/GastrobarView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://safirhotel.uz" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://safirhotel.uz/services" },
    { "@type": "ListItem", position: 3, name: "Gastrobar", item: "https://safirhotel.uz/services/gastrobar" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Gastrobar Dining",
    description:
      "Dine in style at the Safir Hotel Gastrobar in Fergana. Taste exquisite international dishes, enjoy premium buffet breakfasts, and enjoy an exclusive 10% discount for hotel residents.",
    openGraph: {
      title: "Gastrobar Dining | Safir Hotel Fergana",
      description:
        "Dine in style at the Safir Hotel Gastrobar in Fergana. Taste exquisite international dishes, enjoy premium buffet breakfasts, and enjoy an exclusive 10% discount for hotel residents.",
      url: locale === "uz" ? "https://safirhotel.uz/services/gastrobar" : `https://safirhotel.uz/${locale}/services/gastrobar`,
      images: [
        {
          url: "/images/hotel/general/restaurant-2.webp",
          width: 1200,
          height: 630,
          alt: "Safir Hotel Gastrobar restaurant dining, Fergana",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Gastrobar Dining | Safir Hotel Fergana",
      description:
        "Dine in style at the Safir Hotel Gastrobar in Fergana. Taste exquisite international dishes, enjoy premium buffet breakfasts, and enjoy an exclusive 10% discount for hotel residents.",
      images: ["/images/hotel/general/restaurant-2.webp"],
    },
    alternates: buildAlternates("/services/gastrobar", locale),
  };
}

export default function GastrobarPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <GastrobarView />
    </>
  );
}
