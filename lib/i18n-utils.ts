import type { Localized } from "@/data/services";
import { routing, type AppLocale } from "@/i18n/routing";

export function loc(value: Localized, locale: string) {
  return value[(locale as AppLocale) in value ? (locale as AppLocale) : routing.defaultLocale];
}

export function isRtl(locale: string) {
  return locale === "ar";
}
