import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckCircle2, FileCheck2, Info } from "lucide-react";
import { routing, type AppLocale } from "@/i18n/routing";
import { getRelatedServices, getService, services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { ServiceIcon } from "@/components/service-icon";
import { PageHero } from "@/components/sections/page-hero";
import { FaqList } from "@/components/sections/faq-section";
import { ServiceCard } from "@/components/sections/service-card";
import { ContactForm } from "@/components/forms/contact-form";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const l = locale as AppLocale;
  const t = await getTranslations({ locale: l, namespace: "meta" });
  const keyword = service.keyword[l];
  return pageMetadata({
    locale: l,
    path: `/services/${slug}`,
    title: t("serviceTitle", {
      keyword: keyword.charAt(0).toUpperCase() + keyword.slice(1),
      city: siteConfig.city[l],
      service: service.title[l],
    }),
    description: service.shortDescription[l],
  });
}

export default async function ServicePage({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const l = locale as AppLocale;
  setRequestLocale(l);
  const t = await getTranslations({ locale: l });

  const title = service.title[l];
  const faqs = service.faqs.map((f) => ({ q: f.q[l], a: f.a[l] }));
  const related = getRelatedServices(service);
  const formServices = services.map((s) => ({ value: s.slug, label: s.title[l] }));

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service, l),
          faqJsonLd(faqs),
          breadcrumbJsonLd([
            { name: t("service.breadcrumbHome"), url: absoluteUrl(l) },
            { name: t("service.breadcrumbServices"), url: absoluteUrl(l, "/services") },
            { name: title, url: absoluteUrl(l, `/services/${slug}`) },
          ]),
        ]}
      />
      <PageHero
        title={t("service.heroTitle", { service: title, city: siteConfig.city[l] })}
        subtitle={service.shortDescription[l]}
        location={`service_${slug}_hero`}
        whatsappMessage={t("cta.whatsappServiceMessage", { service: title })}
        breadcrumbs={[
          { name: t("service.breadcrumbHome"), href: "/" },
          { name: t("service.breadcrumbServices"), href: "/services" },
          { name: title },
        ]}
      >
        <span className="mb-4 grid size-14 place-items-center rounded-xl bg-white/10 ring-1 ring-white/20">
          <ServiceIcon name={service.icon} className="size-7" />
        </span>
      </PageHero>

      <div className="container-page grid gap-12 py-12 sm:py-16 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          <section aria-labelledby="overview">
            <h2 id="overview" className="mb-4 text-2xl font-bold text-primary">
              {t("service.overview")}
            </h2>
            <p className="text-lg leading-relaxed text-foreground/85">
              {service.fullDescription[l]}
            </p>
          </section>

          <section aria-labelledby="offer">
            <h2 id="offer" className="mb-5 text-2xl font-bold text-primary">
              {t("service.whatWeOffer")}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.subServices.map((s) => (
                <li key={s.en} className="flex items-start gap-3 rounded-lg border bg-card p-4">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  <span className="font-medium">{s[l]}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="documents">
            <h2 id="documents" className="mb-5 text-2xl font-bold text-primary">
              {t("service.documents")}
            </h2>
            <ul className="space-y-3 rounded-xl border bg-muted/40 p-6">
              {service.requiredDocuments.map((d) => (
                <li key={d.en} className="flex items-start gap-3">
                  <FileCheck2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{d[l]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">{t("service.documentsNote")}</p>
          </section>

          <section aria-labelledby="process">
            <h2 id="process" className="mb-5 text-2xl font-bold text-primary">
              {t("service.process")}
            </h2>
            <ol className="relative space-y-6 border-s-2 border-primary/15 ps-8">
              {service.process.map((step, i) => (
                <li key={step.title.en} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -start-[2.85rem] grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground ring-4 ring-background"
                  >
                    {i + 1}
                  </span>
                  <h3 className="text-lg font-semibold">
                    <span className="sr-only">{t("service.stepLabel", { number: i + 1 })}: </span>
                    {step.title[l]}
                  </h3>
                  <p className="mt-1 text-muted-foreground">{step.description[l]}</p>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="fees"
            className="flex gap-4 rounded-xl border border-primary/20 bg-secondary p-6"
          >
            <Info className="size-6 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 id="fees" className="font-semibold text-primary">
                {t("service.feesTitle")}
              </h2>
              <p className="mt-1 text-foreground/80">{t("service.feesNote")}</p>
            </div>
          </section>

          <section aria-labelledby="faqs">
            <h2 id="faqs" className="mb-5 text-2xl font-bold text-primary">
              {t("service.faqs")}
            </h2>
            <FaqList items={faqs} />
          </section>
        </div>

        <aside className="lg:col-span-1">
          <div
            id="enquiry"
            className="rounded-2xl border bg-card p-6 shadow-sm lg:sticky lg:top-28"
          >
            <h2 className="text-xl font-bold text-primary">
              {t("service.enquiryTitle", { service: title })}
            </h2>
            <p className="mt-1 mb-5 text-sm text-muted-foreground">
              {t("service.enquirySubtitle")}
            </p>
            <ContactForm services={formServices} defaultService={slug} source={`service_${slug}`} />
          </div>
        </aside>
      </div>

      <section aria-labelledby="related" className="bg-muted/50 py-14">
        <div className="container-page">
          <h2 id="related" className="mb-8 text-2xl font-bold text-primary">
            {t("service.related")}
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ServiceCard service={r} locale={l} learnMore={t("cta.learnMore")} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
