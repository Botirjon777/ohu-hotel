import GalleryView from "@/features/gallery/GalleryView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Photo & Video Gallery",
    description:
      "Take a visual tour through Safir Hotel Fergana. View photos of our stylish lobby, premium guest rooms, indoor swimming pool, gastrobar, and modern meeting rooms.",
    openGraph: {
      title: "Photo & Video Gallery | Safir Hotel Fergana",
      description:
        "Take a visual tour through Safir Hotel Fergana. View photos of our stylish lobby, premium guest rooms, indoor swimming pool, gastrobar, and modern meeting rooms.",
      url: locale === "uz" ? "https://safirhotel.uz/gallery" : `https://safirhotel.uz/${locale}/gallery`,
      images: [
        {
          url: "/images/hotel/general/reception-2.webp",
          width: 1200,
          height: 630,
          alt: "Safir Hotel Fergana interior gallery",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Photo & Video Gallery | Safir Hotel Fergana",
      description:
        "Take a visual tour through Safir Hotel Fergana. View photos of our stylish lobby, premium guest rooms, indoor swimming pool, gastrobar, and modern meeting rooms.",
      images: ["/images/hotel/general/reception-2.webp"],
    },
    alternates: buildAlternates("/gallery", locale),
  };
}

export default function GalleryPage() {
  return <GalleryView />;
}
