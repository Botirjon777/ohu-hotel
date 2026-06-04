import ContactsView from "@/features/contacts/ContactsView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacts",
  description: "Find Safir Hotel Fergana. Our address: Moturudiy ko'chasi 30V/2, Fergana. Phone: +998 94 559 00 77. Email: safirhotel2024@gmail.com. Check-in from 14:00, check-out until 12:00.",
  openGraph: {
    title: "Contacts | Safir Hotel Fergana",
    description: "Find Safir Hotel Fergana. Our address: Moturudiy ko'chasi 30V/2, Fergana. Phone: +998 94 559 00 77. Email: safirhotel2024@gmail.com.",
    url: "https://safirhotel.uz/contacts",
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
    title: "Contacts | Safir Hotel Fergana",
    description: "Find Safir Hotel Fergana. Our address: Moturudiy ko'chasi 30V/2, Fergana. Phone: +998 94 559 00 77.",
    images: ["/images/hotel/general/hotel-day.webp"],
  },
  alternates: {
    canonical: "https://safirhotel.uz/contacts",
  },
};

export default function ContactsPage() {
  return <ContactsView />;
}
