"use client";

import { useEffect } from "react";
import { pushGtmEvent } from "../lib/gtm";

/** Record phone-button clicks without sending the phone number itself. */
export default function PhoneClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="tel:"]');
      if (!link) return;
      pushGtmEvent({ event: "phone_click" });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
