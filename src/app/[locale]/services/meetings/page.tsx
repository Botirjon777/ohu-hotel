import MeetingsView from "@/features/services/MeetingsView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://safirhotel.uz" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://safirhotel.uz/services" },
    { "@type": "ListItem", position: 3, name: "Meetings & Events", item: "https://safirhotel.uz/services/meetings" },
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Meetings & Corporate Events",
    description:
      "Host successful business meetings and conferences at Safir Hotel Fergana. High-tech corporate venues equipped with modern projectors, premium acoustics, and corporate catering options.",
    openGraph: {
      title: "Meetings & Corporate Events | Safir Hotel Fergana",
      description:
        "Host successful business meetings and conferences at Safir Hotel Fergana. High-tech corporate venues equipped with modern projectors, premium acoustics, and corporate catering options.",
      url: locale === "uz" ? "https://safirhotel.uz/services/meetings" : `https://safirhotel.uz/${locale}/services/meetings`,
      images: [
        {
          url: "/images/hotel/conference-rooms/52-person/1.jpg",
          width: 1200,
          height: 630,
          alt: "Safir Hotel conference hall and meeting rooms, Fergana",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Meetings & Corporate Events | Safir Hotel Fergana",
      description:
        "Host successful business meetings and conferences at Safir Hotel Fergana. High-tech corporate venues equipped with modern projectors, premium acoustics, and corporate catering options.",
      images: ["/images/hotel/conference-rooms/52-person/1.jpg"],
    },
    alternates: buildAlternates("/services/meetings", locale),
  };
}

export default function MeetingsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <MeetingsView />
    </>
  );
}
