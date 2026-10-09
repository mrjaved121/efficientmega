import { useTranslations } from "next-intl";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavLinks } from "./nav-links";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { CtaLink } from "@/components/cta-link";
import { TrackedNavLink } from "@/components/tracked-nav-link";
import { siteConfig, telLink } from "@/lib/site-config";

export function Header() {
  const t = useTranslations();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo />
        <nav aria-label={t("nav.mainNav")} className="hidden lg:block">
          <NavLinks className="flex items-center gap-1" />
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <CtaLink
            href={telLink()}
            event="click_call"
            location="header"
            className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-primary hover:bg-accent md:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span dir="ltr">{siteConfig.phoneDisplay}</span>
          </CtaLink>
          <Button asChild size="lg" className="hidden h-10 px-4 lg:inline-flex">
            <TrackedNavLink href="/quote" event="click_quote" location="header">
              {t("nav.quote")}
            </TrackedNavLink>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
