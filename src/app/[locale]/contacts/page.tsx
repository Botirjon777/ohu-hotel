import ContactsView from "@/features/contacts/ContactsView";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    title: t("contactsTitle"),
    description: t("contactsDesc"),
    openGraph: {
      title: t("contactsTitle"),
      description: t("contactsDesc"),
      url: `https://ohuhotel.uz/${locale}/contacts`,
      images: [
        {
          url: "/images/hotel/general/ohu-hotel.webp",
          width: 1200,
          height: 630,
          alt: "Ohu Palace Hotel Fergana Exterior View",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("contactsTitle"),
      description: t("contactsDesc"),
      images: ["/images/hotel/general/ohu-hotel.webp"],
    },
    alternates: buildAlternates("/contacts", locale),
  };
}

export default function ContactsPage() {
  return <ContactsView />;
}
