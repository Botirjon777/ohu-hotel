"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { MobileSidebar } from "@/components/layout/MobileSidebar";

import { Footer } from "@/components/layout/Footer";
import { useBookingStore } from "@/store/useBookingStore";
import { useLocale } from "next-intl";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import BeBookingForm from "@/components/be-forms/BeBookingForm";
import { BOOKING_ENABLED } from "@/lib/config";

// Shown while online booking is disabled (no Ohu booking-engine code yet)
const BOOKING_DISABLED_MSG: Record<string, string> = {
  en: "Online booking is temporarily unavailable. Please call us to reserve your stay.",
  ru: "Онлайн-бронирование временно недоступно. Пожалуйста, позвоните нам, чтобы забронировать номер.",
  uz: "Onlayn bron qilish vaqtincha mavjud emas. Xona band qilish uchun bizga qo'ng'iroq qiling.",
};

export default function BookingView() {
  const t = useTranslations("Booking");
  const { checkIn, checkOut, adults, childrenAges } = useBookingStore();
  const locale = useLocale();
  const searchParams = useSearchParams();
  const [iframeUrl, setIframeUrl] = useState("");

  const selectedRoomId = searchParams.get("room-type");

  useEffect(() => {
    let nights = 1;
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = end.getTime() - start.getTime();
      if (diffTime > 0) {
        nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      }
    }

    const queryParams = new URLSearchParams({
      accommodationMode: "auto",
      adults: adults.toString(),
      language: locale === 'en' ? 'en' : locale === 'uz' ? 'uz' : 'ru',
      providerId: "507099",
      theme: "express-orange"
    });

    if (selectedRoomId) {
      queryParams.append("roomType", selectedRoomId);
    }

    if (childrenAges && childrenAges.length > 0) {
      queryParams.append("childrenAge", childrenAges.join(";"));
    }

    if (checkIn) {
      queryParams.append("date", checkIn);
      queryParams.append("nights", nights.toString());
    }

    setIframeUrl(`https://uz-ibe.hopenapi.com/booking2/hotel/index.html?${queryParams.toString()}`);
  }, [checkIn, checkOut, adults, childrenAges, locale, selectedRoomId]);

  return (
    <main className="min-h-screen bg-[#1a1108] flex flex-col">
      <Navbar />
      <MobileSidebar />

      <section className="pt-[80px] flex-1 flex flex-col">
        <div className="w-full flex-1 flex flex-col">
          <div className="bg-white overflow-hidden flex-1 min-h-[70vh] flex flex-col">
            {/*{iframeUrl ? (*/}
            {/*  <iframe */}
            {/*    src={iframeUrl}*/}
            {/*    className="w-full h-full flex-1 border-none"*/}
            {/*    title="Booking Engine"*/}
            {/*    allow="payment"*/}
            {/*  />*/}
            {/*) : (*/}
            {/*  <div className="flex-1 flex justify-center items-center">*/}
            {/*    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold"></div>*/}
            {/*  </div>*/}
            {/*)}*/}
            <h2 className="font-cormorant text-2xl md:text-4xl text-text-dark text-center mt-5 mb-5">{t("bookYourStay")}</h2>
            {BOOKING_ENABLED ? (
              <BeBookingForm />
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-5 pb-16 text-center">
                <p className="font-jost text-text-mid max-w-md">
                  {BOOKING_DISABLED_MSG[locale] ?? BOOKING_DISABLED_MSG.ru}
                </p>
                <a
                  href="tel:+998958161010"
                  className="font-jost text-gold text-lg tracking-[1px] border border-gold/40 px-6 py-3 hover:bg-gold hover:text-white transition-colors"
                >
                  +998 95 816 10 10
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer/>

    </main>
  );
}
