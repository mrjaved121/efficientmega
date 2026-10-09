import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";
import { PageHero } from "./page-hero";

/** Shared layout for Privacy Policy and Terms (content lives in messages/*.json under `legal`). */
export async function LegalPage({
  locale,
  kind,
}: {
  locale: AppLocale;
  kind: "privacy" | "terms";
}) {
  const t = await getTranslations({ locale });
  const sections = t.raw(`legal.${kind}.sections`) as { heading: string; body: string }[];
  const vars: Record<string, string> = {
    name: siteConfig.name[locale],
    email: siteConfig.email,
    phone: siteConfig.phoneDisplay,
  };
  const fill = (s: string) => s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? `{${k}}`);
  // PLACEHOLDER: update this date whenever the policy text changes
  const updated = new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-AE", {
    dateStyle: "long",
  }).format(new Date("2026-10-08"));

  return (
    <>
      <PageHero
        title={t(`legal.${kind}.title`)}
        location={`${kind}_hero`}
        showCtas={false}
        breadcrumbs={[{ name: t("nav.home"), href: "/" }, { name: t(`legal.${kind}.title`) }]}
      />
      <div className="container-page max-w-3xl py-12 sm:py-16">
        <p className="mb-8 text-sm text-muted-foreground">
          {t("legal.lastUpdated", { date: updated })}
        </p>
        <div className="space-y-8">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-semibold text-primary">{s.heading}</h2>
              <p className="mt-2 leading-relaxed text-foreground/85">{fill(s.body)}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
