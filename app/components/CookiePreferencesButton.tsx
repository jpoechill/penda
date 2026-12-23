"use client";

import { openConsentPreferences } from "../lib/consent";

export default function CookiePreferencesButton({
  className,
}: {
  className?: string;
}) {
  return (
    <button type="button" className={className} onClick={openConsentPreferences}>
      Cookie Preferences
    </button>
  );
}
