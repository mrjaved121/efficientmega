import { useTranslations } from "next-intl";
import { FileText, Phone } from "lucide-react";
import { CtaLink } from "@/components/cta-link";
import { TrackedNavLink } from "@/components/tracked-nav-link";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { telLink, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const item =
  "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none focus-visible:ring-inset";

/** Sticky bottom bar on mobile: Call | WhatsApp | Get Quote */
export function MobileCtaBar() {
  const t = useTranslations();
  return (
    <nav
      aria-label={t("mobileBar.label")}
      className="fixed inset-x-0 bottom-0 z-40 flex border-t bg-background pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_12px_rgba(0,0,0,0.08)] lg:hidden"
    >
      <CtaLink
        href={telLink()}
        event="click_call"
        location="mobile_bar"
        className={cn(item, "bg-primary text-primary-foreground")}
      >
        <Phone className="size-5" aria-hidden="true" />
        {t("mobileBar.call")}
      </CtaLink>
      <CtaLink
        href={whatsappLink(t("cta.whatsappMessage"))}
        event="click_whatsapp"
        location="mobile_bar"
        external
        className={cn(item, "bg-brand text-brand-foreground")}
      >
        <WhatsAppIcon className="size-5" />
        {t("mobileBar.whatsapp")}
      </CtaLink>
      <TrackedNavLink
        href="/quote"
        event="click_quote"
        location="mobile_bar"
        className={cn(item, "bg-background text-primary focus-visible:ring-primary")}
      >
        <FileText className="size-5" aria-hidden="true" />
        {t("mobileBar.quote")}
      </TrackedNavLink>
    </nav>
  );
}
