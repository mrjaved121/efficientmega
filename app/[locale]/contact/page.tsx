import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { services } from "@/data/services";
import { siteConfig, mailLink, telLink, whatsappLink } from "@/lib/site-config";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CtaLink } from "@/components/cta-link";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { PageHero } from "@/components/sections/page-hero";
import { MapEmbed } from "@/components/sections/map-embed";
import { ContactForm } from "@/components/forms/contact-form";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as AppLocale;
  const t = await getTranslations({ locale: l, namespace: "meta" });
  const vars = { city: siteConfig.city[l], name: siteConfig.name[l] };
  return pageMetadata({
    locale: l,
    path: "/contact",
    title: t("contactTitle", vars),
    description: t("contactDescription", vars),
  });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  const l = locale as AppLocale;
  setRequestLocale(l);
  const t = await getTranslations({ locale: l });
  const addr = siteConfig.address[l];
  const formServices = services.map((s) => ({ value: s.slug, label: s.title[l] }));

  const linkCls = "text-muted-foreground hover:text-primary hover:underline";
  const cards = [
    {
      icon: Phone,
      label: t("contact.phone"),
      content: (
        <span className="flex flex-col items-start">
          <CtaLink
            href={telLink()}
            event="click_call"
            location="contact_page"
            className={linkCls}
            dir="ltr"
          >
            {siteConfig.phoneDisplay}
          </CtaLink>
          <CtaLink
            href={telLink(siteConfig.phone2)}
            event="click_call"
            location="contact_page"
            className={linkCls}
            dir="ltr"
          >
            {siteConfig.phone2Display}
          </CtaLink>
        </span>
      ),
    },
    {
      icon: WhatsAppIcon,
      label: t("contact.whatsapp"),
      content: (
        <CtaLink
          href={whatsappLink(t("cta.whatsappMessage"))}
          event="click_whatsapp"
          location="contact_page"
          external
          className={linkCls}
          dir="ltr"
        >
          {siteConfig.whatsappDisplay}
        </CtaLink>
      ),
    },
    {
      icon: Mail,
      label: t("contact.email"),
      content: (
        <CtaLink href={mailLink()} event="click_email" location="contact_page" className={linkCls}>
          {siteConfig.email}
        </CtaLink>
      ),
    },
    {
      icon: Clock,
      label: t("contact.hours"),
      content: <span className="text-muted-foreground">{siteConfig.hoursDisplay[l]}</span>,
    },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t("nav.home"), url: absoluteUrl(l) },
          { name: t("nav.contact"), url: absoluteUrl(l, "/contact") },
        ])}
      />
      <PageHero
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
        location="contact_hero"
        breadcrumbs={[{ name: t("nav.home"), href: "/" }, { name: t("nav.contact") }]}
      />

      <div className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-5">
        <section aria-labelledby="form-heading" className="lg:col-span-3">
          <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
            <h2 id="form-heading" className="text-2xl font-bold text-primary">
              {t("contact.formTitle")}
            </h2>
            <p className="mt-1 mb-6 text-muted-foreground">{t("contact.formSubtitle")}</p>
            <ContactForm services={formServices} source="contact_page" />
          </div>
        </section>

        <aside className="space-y-4 lg:col-span-2">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {cards.map(({ icon: Icon, label, content }) => (
              <li key={label} className="flex gap-4 rounded-xl border bg-card p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-semibold">{label}</h2>
                  {content}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section aria-labelledby="location-heading" className="pb-16">
        <div className="container-page">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex gap-3">
              <MapPin className="mt-1 size-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 id="location-heading" className="text-2xl font-bold text-primary">
                  {t("contact.address")}
                </h2>
                <p className="mt-1 text-muted-foreground">
                  {addr.street}, {addr.locality}, {addr.country}
                </p>
              </div>
            </div>
            <CtaLink
              href={siteConfig.googleMapsUrl}
              event="click_directions"
              location="contact_page"
              external
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-5 font-medium hover:bg-muted"
            >
              <Navigation className="size-4" aria-hidden="true" />
              {t("cta.directions")}
            </CtaLink>
          </div>
          <MapEmbed title={t("contact.mapTitle")} className="h-[420px]" />
        </div>
      </section>
    </>
  );
}
