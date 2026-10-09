import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { routing, type AppLocale } from "@/i18n/routing";
import type { Service } from "@/data/services";

/** Absolute URL for a locale + path ("/" → "/en"). */
export function absoluteUrl(locale: string, path = "/") {
  const clean = path === "/" ? "" : path;
  return `${siteConfig.url}/${locale}${clean}`;
}

/** Canonical + hreflang alternates for a path. */
export function alternatesFor(locale: string, path = "/"): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = absoluteUrl(l, path);
  languages["x-default"] = absoluteUrl(routing.defaultLocale, path);
  return { canonical: absoluteUrl(locale, path), languages };
}

/** Shared page metadata builder (title, description, canonical, OG, Twitter). */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const l = locale as AppLocale;
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      title,
      description,
      url: absoluteUrl(locale, path),
      siteName: siteConfig.name[l],
      locale: l === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: l === "ar" ? ["en_AE"] : ["ar_AE"],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

// ---------- JSON-LD ----------

export function localBusinessJsonLd(locale: string) {
  const l = locale as AppLocale;
  const addr = siteConfig.address[l];
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name[l],
    description: siteConfig.name[l],
    url: absoluteUrl(locale),
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${siteConfig.url}/${locale}/opengraph-image`,
    logo: `${siteConfig.url}/images/logo.svg`,
    priceRange: "AED",
    address: {
      "@type": "PostalAddress",
      streetAddress: addr.street,
      addressLocality: addr.locality,
      addressRegion: addr.region,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    hasMap: siteConfig.googleMapsUrl,
    openingHoursSpecification: siteConfig.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: { "@type": "City", name: siteConfig.city[l] },
    ...(siteConfig.social.length ? { sameAs: siteConfig.social } : {}),
  };
}

export function serviceJsonLd(service: Service, locale: string) {
  const l = locale as AppLocale;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title[l],
    serviceType: service.title[l],
    description: service.shortDescription[l],
    url: absoluteUrl(locale, `/services/${service.slug}`),
    provider: { "@id": `${siteConfig.url}/#business` },
    areaServed: { "@type": "City", name: siteConfig.city[l] },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title[l],
      itemListElement: service.subServices.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s[l] },
      })),
    },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
