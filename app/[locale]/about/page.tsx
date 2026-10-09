import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeartHandshake, ShieldCheck, Target } from "lucide-react";
import type { AppLocale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { HeroVisual } from "@/components/sections/hero-visual";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { CtaSection } from "@/components/sections/cta-section";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as AppLocale;
  const t = await getTranslations({ locale: l, namespace: "meta" });
  const vars = { city: siteConfig.city[l], name: siteConfig.name[l] };
  return pageMetadata({
    locale: l,
    path: "/about",
    title: t("aboutTitle", vars),
    description: t("aboutDescription", vars),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  const l = locale as AppLocale;
  setRequestLocale(l);
  const t = await getTranslations({ locale: l });
  const vars = { city: siteConfig.city[l], name: siteConfig.name[l] };
  const values = [
    { icon: ShieldCheck, title: t("about.value1Title"), desc: t("about.value1Desc") },
    { icon: Target, title: t("about.value2Title"), desc: t("about.value2Desc") },
    { icon: HeartHandshake, title: t("about.value3Title"), desc: t("about.value3Desc") },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: t("nav.home"), url: absoluteUrl(l) },
          { name: t("nav.about"), url: absoluteUrl(l, "/about") },
        ])}
      />
      <PageHero
        title={t("about.title", vars)}
        subtitle={t("about.subtitle", vars)}
        location="about_hero"
        breadcrumbs={[{ name: t("nav.home"), href: "/" }, { name: t("nav.about") }]}
      />

      <section aria-labelledby="story" className="py-16 sm:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 id="story" className="text-2xl font-bold text-primary sm:text-3xl">
              {t("about.storyTitle")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/85">
              {t("about.story1", vars)}
            </p>
            <p className="mt-4 leading-relaxed text-foreground/85">{t("about.story2")}</p>
            <div className="mt-8 rounded-xl border-s-4 border-brand bg-muted/50 p-6">
              <h3 className="font-semibold text-primary">{t("about.missionTitle")}</h3>
              <p className="mt-2 text-foreground/85">{t("about.mission")}</p>
            </div>
          </div>
          <div className="rounded-3xl bg-primary p-3 sm:p-4">
            <HeroVisual className="shadow-none" />
          </div>
        </div>
      </section>

      <section aria-labelledby="values" className="pb-16 sm:pb-20">
        <div className="container-page">
          <h2 id="values" className="mb-8 text-center text-2xl font-bold text-primary sm:text-3xl">
            {t("about.valuesTitle")}
          </h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="rounded-xl border bg-card p-6">
                <Icon className="size-8 text-brand" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-muted-foreground">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WhyChooseUs />
      <CtaSection
        title={t("home.finalCta.title")}
        subtitle={t("home.finalCta.subtitle")}
        location="about_final_cta"
      />
    </>
  );
}
