"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RouteChangeHandler() {
  const pathname = usePathname();

  useEffect(() => {
    // Scroll to top when route changes
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
