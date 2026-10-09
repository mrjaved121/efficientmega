import { useLocale, useTranslations } from "next-intl";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Logo } from "./logo";
import { navItems } from "./nav-items";
import { CtaLink } from "@/components/cta-link";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { services } from "@/data/services";
import { siteConfig, mailLink, telLink, whatsappLink } from "@/lib/site-config";
import type { AppLocale } from "@/i18n/routing";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as AppLocale;
  const city = siteConfig.city[locale];
  const addr = siteConfig.address[locale];
  const link = "text-white/80 hover:text-white hover:underline";
  const heading = "mb-4 text-sm font-semibold uppercase tracking-wide text-white";
  return (
    <footer className="bg-primary pb-20 text-white lg:pb-0">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo inverted />
          <p className="text-sm text-white/80">{t("footer.about", { city })}</p>
        </div>
        <div>
          <h2 className={heading}>{t("footer.quickLinks")}</h2>
          <ul className="space-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/quote" className={link}>
                {t("nav.quote")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t("footer.services")}</h2>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={link}>
                  {s.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t("footer.contact")}</h2>
          <address className="space-y-3 text-sm text-white/80 not-italic">
            <p className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                {addr.street}, {addr.locality}, {addr.country}
              </span>
            </p>
            <div className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span className="flex flex-col items-start">
                <CtaLink
                  href={telLink()}
                  event="click_call"
                  location="footer"
                  className={link}
                  dir="ltr"
                >
                  {siteConfig.phoneDisplay}
                </CtaLink>
                <CtaLink
                  href={telLink(siteConfig.phone2)}
                  event="click_call"
                  location="footer"
                  className={link}
                  dir="ltr"
                >
                  {siteConfig.phone2Display}
                </CtaLink>
              </span>
            </div>
            <p className="flex gap-2">
              <WhatsAppIcon className="mt-0.5 size-4 shrink-0" />
              <CtaLink
                href={whatsappLink(t("cta.whatsappMessage"))}
                event="click_whatsapp"
                location="footer"
                external
                className={link}
                dir="ltr"
              >
                {siteConfig.whatsappDisplay}
              </CtaLink>
            </p>
            <p className="flex gap-2">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <CtaLink href={mailLink()} event="click_email" location="footer" className={link}>
                {siteConfig.email}
              </CtaLink>
            </p>
            <p className="flex gap-2">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{siteConfig.hoursDisplay[locale]}</span>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-white/75 md:flex-row md:items-center md:justify-between">
          <p>
            {t("footer.rights", { year: new Date().getFullYear(), name: siteConfig.name[locale] })}
          </p>
          <p className="max-w-xl">{t("footer.disclaimer")}</p>
          <div className="flex gap-4">
            <Link href="/privacy" className={link}>
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className={link}>
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
