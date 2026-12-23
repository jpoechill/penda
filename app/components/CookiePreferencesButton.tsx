"use client";

import { useEffect, useState } from "react";
import {
  CONSENT_CHANGE_EVENT,
  openConsentPreferences,
  readStoredConsent,
  updateConsent,
  type ConsentChoice,
} from "../lib/consent";

function statusLabel(choice: ConsentChoice | null): string {
  if (choice === "granted") return "Accepted";
  if (choice === "denied") return "Denied";
  return "Not set";
}

export default function CookiePreferencesButton({
  className,
}: {
  className?: string;
}) {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);

  useEffect(() => {
    const syncChoice = () => setChoice(readStoredConsent());
    syncChoice();
    window.addEventListener(CONSENT_CHANGE_EVENT, syncChoice);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, syncChoice);
  }, []);

  const accepted = choice === "granted";

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <button type="button" className={className} onClick={openConsentPreferences}>
        Cookie Preferences
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={accepted}
        aria-label={`Cookie preferences ${statusLabel(choice)}`}
        className="inline-flex items-center gap-2 text-white/85"
        onClick={() => updateConsent(accepted ? "denied" : "granted")}
      >
        <span
          aria-hidden="true"
          className={`relative h-5 w-9 rounded-full transition ${
            accepted ? "bg-white" : "bg-white/25"
          }`}
        >
          <span
            className={`absolute top-0.5 h-4 w-4 rounded-full transition ${
              accepted ? "left-4 bg-primary-dark" : "left-0.5 bg-white"
            }`}
          />
        </span>
        <span className="min-w-[4.5rem] text-left text-sm">{statusLabel(choice)}</span>
      </button>
    </div>
  );
}
