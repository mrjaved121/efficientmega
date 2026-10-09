"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NavLinks } from "./nav-links";
import { LanguageSwitcher } from "./language-switcher";
import { CtaLink } from "@/components/cta-link";
import { TrackedNavLink } from "@/components/tracked-nav-link";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const t = useTranslations();
  const locale = useLocale();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label={t("nav.menu")}>
          <Menu className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side={locale === "ar" ? "left" : "right"} className="w-[85vw] max-w-sm">
        <SheetHeader>
          <SheetTitle>{t("nav.mainNav")}</SheetTitle>
        </SheetHeader>
        <nav
          aria-label={t("nav.mainNav")}
          className="flex flex-col gap-6 overflow-y-auto px-4 pb-6"
        >
          <NavLinks
            className="flex flex-col gap-1"
            linkClassName="block py-3 text-base"
            onNavigate={() => setOpen(false)}
          />
          <LanguageSwitcher className="self-start" />
          <div className="flex flex-col gap-3">
            <Button asChild size="lg" className="h-12 text-base">
              <TrackedNavLink
                href="/quote"
                event="click_quote"
                location="mobile_menu"
                onClick={() => setOpen(false)}
              >
                {t("cta.getQuote")}
              </TrackedNavLink>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 text-base">
              <CtaLink href={telLink()} event="click_call" location="mobile_menu">
                <Phone className="size-5" aria-hidden="true" />
                <span dir="ltr">{siteConfig.phoneDisplay}</span>
              </CtaLink>
            </Button>
            <Button
              asChild
              size="lg"
              className="h-12 bg-brand text-base text-brand-foreground hover:bg-brand/90"
            >
              <CtaLink
                href={whatsappLink(t("cta.whatsappMessage"))}
                event="click_whatsapp"
                location="mobile_menu"
                external
              >
                <WhatsAppIcon className="size-5" />
                {t("cta.whatsapp")}
              </CtaLink>
            </Button>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
