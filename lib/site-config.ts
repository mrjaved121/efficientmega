/**
 * Central business configuration.
 * Edit the values below to update business details across the entire site.
 * Values marked PLACEHOLDER should be confirmed before going live.
 */
const PRODUCTION_URL = "https://www.efficientmega.ae";

// NEXT_PUBLIC_SITE_URL can still point somewhere else (e.g. a preview). The bare
// efficientmega.ae is mapped to www so Google never sees a canonical that redirects.
function resolveSiteUrl(): string {
  const fromEnv = (process.env.NEXT_PUBLIC_SITE_URL || "").trim().replace(/\/+$/, "");
  if (!fromEnv || /^https?:\/\/efficientmega\.ae$/i.test(fromEnv)) return PRODUCTION_URL;
  return fromEnv;
}

export const siteConfig = {
  // PLACEHOLDER: confirm business name (English + Arabic)
  name: {
    en: "Efficient Mega Business Services",
    ar: "إفيشنت ميجا لخدمات الأعمال",
  },
  shortName: {
    en: "Efficient Mega",
    ar: "إفيشنت ميجا",
  },
  city: {
    en: "Dubai",
    ar: "دبي",
  },
  address: {
    en: {
      street: "Office #301, 3rd Floor, Amer Center, Coastal Building, Al Qusais 2",
      locality: "Dubai",
      region: "Dubai",
      country: "United Arab Emirates",
    },
    ar: {
      street: "مكتب رقم 301، الطابق الثالث، مركز آمر، مبنى كوستال، القصيص 2",
      locality: "دبي",
      region: "دبي",
      country: "الإمارات العربية المتحدة",
    },
    countryCode: "AE",
  },
  // PLACEHOLDER: approximate coordinates for Al Qusais 2 — replace with the exact office pin
  geo: {
    latitude: 25.2756,
    longitude: 55.3871,
  },
  // Google Maps: link opens directions, embed is shown on Home + Contact pages.
  // Tip: for an exact pin, open your Google Business listing → Share → "Embed a map"
  // and paste the iframe `src` into googleMapsEmbedUrl.
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Amer+Center+Coastal+Building+Al+Qusais+2+Dubai",
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sAmer+Center,+Coastal+Building,+Al+Qusais+2,+Dubai!6i16",

  // Contact details. Use international format without spaces for `phone` / `whatsapp`.
  phone: "+971506855531",
  phoneDisplay: "+971 50 685 5531",
  phone2: "+971504628485",
  phone2Display: "+971 50 462 8485",
  whatsapp: "971506855531", // digits only, used for wa.me links
  whatsappDisplay: "+971 50 685 5531",
  email: "info@efficientmega.ae", // PLACEHOLDER: confirm email

  // PLACEHOLDER: working hours (schema.org format + display text)
  openingHours: [
    {
      days: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "22:00",
    },
  ],
  hoursDisplay: {
    en: "Sat – Thu: 8:00 AM – 10:00 PM · Friday: Closed",
    ar: "السبت – الخميس: 8:00 صباحاً – 10:00 مساءً · الجمعة: مغلق",
  },

  // Production domain (no trailing slash). The live site answers on www (the bare domain
  // redirects there), so canonical URLs, the sitemap and robots.txt must use www too.
  url: resolveSiteUrl(),

  // Optional social profiles (used in LocalBusiness schema `sameAs`)
  social: [] as string[],
} as const;

export type SiteConfig = typeof siteConfig;

export function telLink(phone: string = siteConfig.phone) {
  return `tel:${phone}`;
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailLink() {
  return `mailto:${siteConfig.email}`;
}
