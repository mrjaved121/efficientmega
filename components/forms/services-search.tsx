"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ServiceCard } from "@/components/sections/service-card";
import { services } from "@/data/services";
import type { AppLocale } from "@/i18n/routing";

/** Services overview grid with instant search across titles, descriptions and sub-services. */
export function ServicesSearch() {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return services;
    return services.filter((s) =>
      [s.title, s.shortDescription, s.keyword, ...s.subServices]
        .flatMap((v) => [v.en, v.ar])
        .some((text) => text.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div>
      <div className="relative mx-auto mb-4 max-w-xl">
        <label htmlFor="service-search" className="sr-only">
          {t("servicesPage.searchLabel")}
        </label>
        <Search
          className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          id="service-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("servicesPage.searchPlaceholder")}
          className="h-12 ps-10 text-base"
        />
      </div>
      <p className="mb-8 text-center text-sm text-muted-foreground" aria-live="polite">
        {t("servicesPage.resultsCount", { count: filtered.length })}
      </p>
      {filtered.length ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <li key={service.slug}>
              <ServiceCard
                service={service}
                locale={locale}
                learnMore={t("cta.learnMore")}
                headingLevel="h2"
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          {t("servicesPage.noResults")}
        </p>
      )}
    </div>
  );
}
