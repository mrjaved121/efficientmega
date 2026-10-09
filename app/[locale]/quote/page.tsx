import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteFormWithParams } from "@/components/forms/quote-form-with-params";
import { QuoteForm } from "@/components/forms/quote-form";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/quote">): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as AppLocale;
  const t = await getTranslations({ locale: l, namespace: "meta" });
  const vars = { city: siteConfig.city[l], name: siteConfig.name[l] };
  return pageMetadata({
    locale: l,
    path: "/quote",
    title: t("quoteTitle", vars),
    description: t("quoteDescription", vars),
  });
}

export default async function QuotePage({ params }: PageProps<"/[locale]/quote">) {
  const { locale } = await params;
  const l = locale as AppLocale;
  setRequestLocale(l);
  const t = await getTranslations({ locale: l });
  const formServices = services.map((s) => ({ value: s.slug, label: s.title[l] }));

  return (
    <>
      <PageHero
        title={t("quote.title")}
        subtitle={t("quote.subtitle")}
        location="quote_hero"
        breadcrumbs={[{ name: t("nav.home"), href: "/" }, { name: t("nav.quote") }]}
      />
      <section className="py-12 sm:py-16">
        <div className="container-page max-w-3xl">
          <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-10">
            <Suspense fallback={<QuoteForm services={formServices} />}>
              <QuoteFormWithParams services={formServices} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
