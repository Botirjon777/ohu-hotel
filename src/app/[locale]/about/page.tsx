import AboutView from "@/features/about-us/AboutView";
import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "About Us",
    description:
      "Learn more about Safir Hotel Fergana. Discover our hospitality standards, check-in policies, guest services, and find our prime location in Fergana.",
    openGraph: {
      title: "About Us | Safir Hotel Fergana",
      description:
        "Learn more about Safir Hotel Fergana. Discover our hospitality standards, check-in policies, guest services, and find our prime location in Fergana.",
      url: locale === "uz" ? "https://safirhotel.uz/about" : `https://safirhotel.uz/${locale}/about`,
      images: [
        {
          url: "/images/hotel/general/reception.webp",
          width: 1200,
          height: 630,
          alt: "Reception lounge at Safir Hotel Fergana",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "About Us | Safir Hotel Fergana",
      description:
        "Learn more about Safir Hotel Fergana. Discover our hospitality standards, check-in policies, guest services, and find our prime location in Fergana.",
      images: ["/images/hotel/general/reception.webp"],
    },
    alternates: buildAlternates("/about", locale),
  };
}

export default function AboutPage() {
  return <AboutView />;
}
