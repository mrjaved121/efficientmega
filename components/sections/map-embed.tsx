import { useLocale, useTranslations } from "next-intl";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/cta-link";
import { siteConfig, telLink } from "@/lib/site-config";
import type { AppLocale } from "@/i18n/routing";
import { SectionHeading } from "./section-heading";

/** Lazy-loaded Google Map iframe for the office address. */
export function MapEmbed({ title, className }: { title: string; className?: string }) {
  return (
    <div className={className}>
      <iframe
        src={siteConfig.googleMapsEmbedUrl}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-full min-h-80 w-full rounded-xl border-0"
      />
    </div>
  );
}

/** Home page "Visit our office" section with address card + map. */
export function MapSection() {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const addr = siteConfig.address[locale];
  return (
    <section aria-labelledby="map-heading" className="bg-muted/50 py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          id="map-heading"
          title={t("home.map.title")}
          subtitle={t("home.map.subtitle")}
        />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-5 rounded-xl border bg-card p-6">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="block font-semibold">{t("contact.address")}</span>
                <span className="text-muted-foreground">
                  {addr.street}, {addr.locality}, {addr.country}
                </span>
              </span>
            </p>
            <p className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="block font-semibold">{t("contact.hours")}</span>
                <span className="text-muted-foreground">{siteConfig.hoursDisplay[locale]}</span>
              </span>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="block font-semibold">{t("contact.phone")}</span>
                <CtaLink
                  href={telLink()}
                  event="click_call"
                  location="map_section"
                  className="text-muted-foreground hover:text-primary"
                  dir="ltr"
                >
                  {siteConfig.phoneDisplay}
                </CtaLink>
              </span>
            </p>
            <Button asChild size="lg" variant="outline" className="h-11 w-full">
              <CtaLink
                href={siteConfig.googleMapsUrl}
                event="click_directions"
                location="map_section"
                external
              >
                <Navigation className="size-4" aria-hidden="true" />
                {t("cta.directions")}
              </CtaLink>
            </Button>
          </div>
          <MapEmbed title={t("contact.mapTitle")} className="lg:col-span-2" />
        </div>
      </div>
    </section>
  );
}
