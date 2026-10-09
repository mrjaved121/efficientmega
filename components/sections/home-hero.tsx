import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2, MapPin } from "lucide-react";
import { CtaButtons } from "./cta-buttons";
import { HeroVisual } from "./hero-visual";
import { siteConfig } from "@/lib/site-config";
import type { AppLocale } from "@/i18n/routing";

export function HomeHero() {
  const t = useTranslations("home.hero");
  const locale = useLocale() as AppLocale;
  const city = siteConfig.city[locale];
  const trust = [t("trust1"), t("trust2"), t("trust3")];
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(34,197,94,0.22),transparent_50%)]"
      />
      <div className="relative container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium ring-1 ring-white/20">
            <MapPin className="size-4" aria-hidden="true" />
            {t("badge", { city })}
          </p>
          <h1 className="text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-xl text-base text-pretty text-white/85 sm:text-lg">
            {t("subtitle")}
          </p>
          <CtaButtons location="home_hero" showQuote inverted className="mt-8" />
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
            {trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-green-300" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden lg:block">
          {/* Brand illustration. To use a real photo instead, swap for <Image src="/images/hero.jpg" … /> */}
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
