import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import en from "../../../new-translations/en.json";
import ru from "../../../new-translations/ru.json";
import uz from "../../../new-translations/uz.json";

const allMessages = { en, ru, uz };
import { PopupProvider } from "@/lib/PopupContext";
import GalleryPopup from "@/components/ui/GalleryPopup";
import { BasePopup } from "@/components/ui/BasePopup";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { RouteChangeHandler } from "@/components/ui/RouteChangeHandler";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Safir Hotel Fergana",
  description:
    "Experience genuine hospitality, premium rooms, and modern comfort in the heart of Fergana.",
  url: "https://safirhotel.uz/uz",
  telephone: "+998945590077",
  email: "safirhotel2024@gmail.com",
  checkinTime: "14:00",
  checkoutTime: "12:00",
  numberOfRooms: 63,
  currenciesAccepted: "UZS, USD",
  paymentAccepted: "Cash, Credit Card",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Moturudiy ko'chasi, 30V/2",
    addressLocality: "Fergana",
    addressRegion: "Fergana Region",
    addressCountry: "UZ",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "40.3834",
    longitude: "71.7833",
  },
  image: "https://safirhotel.uz/images/hotel/general/hotel-day.webp",
  starRating: { "@type": "Rating", ratingValue: "5" },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "120",
    bestRating: "5",
  },
  priceRange: "$$",
  sameAs: [
    "https://www.instagram.com/safir_hotell/",
    "https://t.me/safirhotell",
  ],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
    { "@type": "LocationFeatureSpecification", name: "Spa", value: true },
    { "@type": "LocationFeatureSpecification", name: "Indoor Pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Fitness Center", value: true },
    { "@type": "LocationFeatureSpecification", name: "Conference Rooms", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Safir Hotel Fergana — Luxury Hotel in Fergana, Uzbekistan",
    template: "%s | Safir Hotel Fergana",
  },
  description:
    "Experience genuine hospitality, premium rooms, and modern comfort in the heart of Fergana. Safir Hotel — a place you will want to return to.",
  keywords: [
    "safir hotel",
    "safir hotel fergana",
    "hotel fergana",
    "fergana hotel",
    "mehmonxona fargona",
    "fargona mehmonxona",
    "гостиница фергана",
    "фергана гостиница",
    "safir mehmonxonasi",
    "best hotel in fergana",
    "luxury accommodation fergana",
    "гостиница в фергане",
    "отель фергана",
  ],
  authors: [{ name: "Safir Hotel" }],
  creator: "Safir Hotel",
  publisher: "Safir Hotel",
  openGraph: {
    type: "website",
    siteName: "Safir Hotel Fergana",
  },
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = allMessages[locale as keyof typeof allMessages];

  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="Asia/Tashkent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PopupProvider>
        <RouteChangeHandler />
        <div className="overflow-x-hidden relative w-full flex flex-col min-h-screen">
          {children}
          <BasePopup />
          <GalleryPopup />
          <ScrollToTop />
        </div>
      </PopupProvider>
    </NextIntlClientProvider>
  );
}
