/** Public GTM container. Analytics tags are managed in Tag Manager, not in this app. */
export const GTM_ID = "GTM-P8QWVVQG";

type SafeEvent = {
  event: string;
  page_path?: string;
  page_title?: string;
};

const BLOCKED_KEYS = [
  "name",
  "email",
  "phone",
  "contact",
  "notes",
  "availability",
  "referral",
  "address",
  "medical",
  "diagnosis",
  "medication",
];

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Push a tracking event that never includes personal or care details. */
export function pushGtmEvent(payload: SafeEvent) {
  if (typeof window === "undefined") return;
  const safe: Record<string, string> = { event: payload.event };
  if (payload.page_path) safe.page_path = payload.page_path;
  if (payload.page_title) safe.page_title = payload.page_title;

  for (const key of Object.keys(safe)) {
    if (BLOCKED_KEYS.includes(key)) delete safe[key];
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(safe);
}
