import HomeView from "@/features/home/HomeView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safir Hotel Fergana — Above the Ordinary - Official site",
  description: "Experience absolute comfort and premium service at Safir Hotel in Fergana. Book luxurious suites, enjoy our heated indoor pool, and indulge in refined dining.",
  openGraph: {
    title: "Safir Hotel Fergana — Above the Ordinary",
    description: "Experience absolute comfort and premium service at Safir Hotel in Fergana. Book luxurious suites, enjoy our heated indoor pool, and indulge in refined dining.",
    url: "https://safirhotel.uz",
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
    title: "Safir Hotel Fergana — Above the Ordinary",
    description: "Experience absolute comfort and premium service at Safir Hotel in Fergana. Book luxurious suites, enjoy our heated indoor pool, and indulge in refined dining.",
    images: ["/images/hotel/general/hotel-day.webp"],
  },
  alternates: {
    canonical: "https://safirhotel.uz",
  },
};

export default function Home() {
  return <HomeView />;
}
