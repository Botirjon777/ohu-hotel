'use client';
import React from "react";
import {useEffect} from "react";
import "./be-style.css";
import {useLocale} from "next-intl";
import { BOOKING_ENABLED } from "@/lib/config";

export default function BeBookingForm() {
  const locale = useLocale();
  const bookingForm = (w: any) => {
    // @ts-ignore
    !function(e,n){
      // @ts-ignore
      var t="bookingengine",o="integration",i=e[t]=e[t]||{},a=i[o]=i[o]||{},r="__cq",c="__loader",d="getElementsByTagName";
      // @ts-ignore
      if(n=n||[],a[r]=a[r]?a[r].concat(n):n,!a[c]){a[c]=!0;var l=e.document,g=l[d]("head")[0]||l[d]("body")[0];
        // @ts-ignore
        !function n(i){if(0!==i.length){var a=l.createElement("script");a.type="text/javascript",a.async=!0,a.src="https://"+i[0]+"/integration/loader.js",
            a.onerror=a.onload=function(n,i)
                // @ts-ignore
                {return function(){e[t]&&e[t][o]&&e[t][o].loaded||(g.removeChild(n),i())}}(a,(function(){n(i.slice(1,i.length))})),g.appendChild(a)}}(
            ["uz-ibe.hopenapi.com", "ibe.hopenapi.com", "ibe.behopenapi.com"])}
    }(window, [
      // TODO: replace with Ohu Palace Hotel's booking-engine integration code (this one is registered to the old Safir hotel)
      ["setContext", "BE-INT-safirhotel-uz_2026-06-03", locale],
      ["embed", "booking-form", {
        container: "be-booking-form"
      }]
    ]);
  };

  useEffect(() => {
    if (!BOOKING_ENABLED) return;
    bookingForm(window);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          const container = document.getElementById("be-booking-form");
          if (container) {
            const iframes = container.getElementsByTagName("iframe");
            for (let i = 0; i < iframes.length; i++) {
              if (!iframes[i].hasAttribute("title")) {
                iframes[i].setAttribute("title", "Booking Engine");
              }
            }
          }
        }
      });
    });

    const targetNode = document.getElementById("be-booking-form");
    if (targetNode) {
      observer.observe(targetNode, { childList: true, subtree: true });
    }

    return () => observer.disconnect();
  }, [locale]);

  if (!BOOKING_ENABLED) return null;

  return (
      <div id="be-booking-form" />
  )
}