/**
 * Small analytics helper for GA4 + Meta Pixel.
 * Scripts are only loaded when NEXT_PUBLIC_GA4_ID / NEXT_PUBLIC_META_PIXEL_ID are set
 * (see components/analytics.tsx). Calls below are no-ops otherwise.
 */
export type CtaEvent =
  | "click_call"
  | "click_whatsapp"
  | "click_email"
  | "click_directions"
  | "click_quote"
  | "form_submit";

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const META_EVENT: Partial<Record<CtaEvent, string>> = {
  click_call: "Contact",
  click_whatsapp: "Contact",
  click_email: "Contact",
  form_submit: "Lead",
};

export function trackEvent(event: CtaEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, params);
    const metaEvent = META_EVENT[event];
    if (metaEvent) window.fbq?.("track", metaEvent, params);
    else window.fbq?.("trackCustom", event, params);
  } catch {
    // never let analytics break the UI
  }
}
