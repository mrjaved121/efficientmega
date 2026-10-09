import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { services } from "@/data/services";
import type { AppLocale } from "@/i18n/routing";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "./section-heading";
import { ServiceCard } from "./service-card";

export function ServicesGrid() {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  return (
    <section aria-labelledby="services-heading" className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading
          id="services-heading"
          title={t("home.services.title")}
          subtitle={t("home.services.subtitle")}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, i) => (
            <li key={service.slug}>
              <FadeIn delay={Math.min(i * 0.04, 0.3)} className="h-full">
                <ServiceCard service={service} locale={locale} learnMore={t("cta.learnMore")} />
              </FadeIn>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg" className="h-11 px-5">
            <Link href="/services">
              {t("cta.viewAllServices")}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
