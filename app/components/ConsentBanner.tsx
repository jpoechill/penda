"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CONSENT_OPEN_EVENT,
  readStoredConsent,
  updateConsent,
} from "../lib/consent";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readStoredConsent() === null);

    const openBanner = () => setVisible(true);
    window.addEventListener(CONSENT_OPEN_EVENT, openBanner);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, openBanner);
  }, []);

  if (!visible) return null;

  function choose(choice: "granted" | "denied") {
    updateConsent(choice);
    setVisible(false);
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-border bg-white/95 p-4 shadow-[0_-8px_30px_rgba(28,47,54,0.12)] backdrop-blur-md sm:p-5"
      role="dialog"
      aria-labelledby="consent-banner-title"
      aria-describedby="consent-banner-desc"
    >
      <div className="container-site flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <h2 id="consent-banner-title" className="font-display text-lg font-semibold text-foreground">
            Privacy choices
          </h2>
          <p id="consent-banner-desc" className="mt-1 text-sm leading-relaxed text-muted">
            We use cookies for analytics and advertising measurement. We do not send names, contact
            details, or care notes to advertising platforms. See our{" "}
            <Link href="/privacy" className="font-semibold text-primary hover:underline">
              Privacy page
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button type="button" className="btn-secondary !py-2.5 text-sm" onClick={() => choose("denied")}>
            Decline
          </button>
          <button type="button" className="btn-primary !py-2.5 text-sm" onClick={() => choose("granted")}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
