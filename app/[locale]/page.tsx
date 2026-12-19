import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { HomeHero } from "@/components/sections/home-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { HowItWorks } from "@/components/sections/how-it-works";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { MapSection } from "@/components/sections/map-embed";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as AppLocale;
  const t = await getTranslations({ locale: l, namespace: "meta" });
  const vars = { city: siteConfig.city[l], name: siteConfig.name[l] };
  return {
    ...pageMetadata({
      locale: l,
      path: "/",
      title: t("homeTitle", vars),
      description: t("homeDescription", vars),
    }),
    title: { absolute: `${t("homeTitle", vars)} | ${siteConfig.shortName[l]}` },
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const l = locale as AppLocale;
  setRequestLocale(l);
  const t = await getTranslations({ locale: l, namespace: "home" });
  const faqs = (t.raw("faq.items") as { q: string; a: string }[]).map((f) => ({
    q: f.q,
    a: f.a.replace("{hours}", siteConfig.hoursDisplay[l]),
  }));

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <HomeHero />
      <ServicesGrid />
      <WhyChooseUs />
      <HowItWorks />
      {/* Testimonials are hidden until real customer reviews are added (messages/*.json, home.testimonials). */}
      <FaqSection title={t("faq.title")} items={faqs} />
      <CtaSection
        title={t("finalCta.title")}
        subtitle={t("finalCta.subtitle")}
        location="home_final_cta"
      />
      <MapSection />
    </>
  );
}
