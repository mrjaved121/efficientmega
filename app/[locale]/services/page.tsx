import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { ServicesSearch } from "@/components/forms/services-search";
import { CtaSection } from "@/components/sections/cta-section";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as AppLocale;
  const t = await getTranslations({ locale: l, namespace: "meta" });
  const vars = { city: siteConfig.city[l], name: siteConfig.name[l] };
  return pageMetadata({
    locale: l,
    path: "/services",
    title: t("servicesTitle", vars),
    description: t("servicesDescription", vars),
  });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  const l = locale as AppLocale;
  setRequestLocale(l);
  const t = await getTranslations({ locale: l });
  const city = siteConfig.city[l];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t("service.breadcrumbHome"), url: absoluteUrl(l) },
          { name: t("service.breadcrumbServices"), url: absoluteUrl(l, "/services") },
        ])}
      />
      <PageHero
        title={t("servicesPage.title", { city })}
        subtitle={t("servicesPage.subtitle")}
        location="services_hero"
        breadcrumbs={[
          { name: t("service.breadcrumbHome"), href: "/" },
          { name: t("service.breadcrumbServices") },
        ]}
      />
      <section className="py-12 sm:py-16">
        <div className="container-page">
          <ServicesSearch />
        </div>
      </section>
      <CtaSection
        title={t("home.finalCta.title")}
        subtitle={t("home.finalCta.subtitle")}
        location="services_final_cta"
      />
    </>
  );
}
