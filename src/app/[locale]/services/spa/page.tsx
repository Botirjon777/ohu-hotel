import SpaView from "@/features/services/SpaView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://safirhotel.uz" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://safirhotel.uz/services" },
    { "@type": "ListItem", position: 3, name: "Fitness & SPA", item: "https://safirhotel.uz/services/spa" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Fitness & SPA Wellness",
    description:
      "Rejuvenate at the Safir Hotel SPA in Fergana. Enjoy our heated indoor swimming pool, traditional Finnish steam bath, Turkish Hammam, and fully equipped fitness gym.",
    openGraph: {
      title: "Fitness & SPA Wellness | Safir Hotel Fergana",
      description:
        "Rejuvenate at the Safir Hotel SPA in Fergana. Enjoy our heated indoor swimming pool, traditional Finnish steam bath, Turkish Hammam, and fully equipped fitness gym.",
      url: locale === "uz" ? "https://safirhotel.uz/services/spa" : `https://safirhotel.uz/${locale}/services/spa`,
      images: [
        {
          url: "/images/hotel/general/pool.webp",
          width: 1200,
          height: 630,
          alt: "Safir Hotel heated indoor swimming pool and spa, Fergana",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Fitness & SPA Wellness | Safir Hotel Fergana",
      description:
        "Rejuvenate at the Safir Hotel SPA in Fergana. Enjoy our heated indoor swimming pool, traditional Finnish steam bath, Turkish Hammam, and fully equipped fitness gym.",
      images: ["/images/hotel/general/pool.webp"],
    },
    alternates: buildAlternates("/services/spa", locale),
  };
}

export default function SpaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SpaView />
    </>
  );
}
