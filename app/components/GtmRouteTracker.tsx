"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { pushGtmEvent } from "../lib/gtm";

/**
 * Next.js client-side navigation does not reload the document, so GTM's
 * default Page View trigger only fires on the first load. This emits a
 * path/title-only event after each in-app navigation. Configure GA/Ads
 * page views from either GA4 Enhanced Measurement history events OR this
 * event — not both — to avoid double counting.
 */
export default function GtmRouteTracker() {
  const pathname = usePathname();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }

    pushGtmEvent({
      event: "virtual_page_view",
      page_path: pathname,
      page_title: typeof document !== "undefined" ? document.title : undefined,
    });
  }, [pathname]);

  return null;
}
