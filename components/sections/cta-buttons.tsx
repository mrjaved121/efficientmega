import { useTranslations } from "next-intl";
import { FileText, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaLink } from "@/components/cta-link";
import { TrackedNavLink } from "@/components/tracked-nav-link";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { telLink, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Primary CTA group: Call Now + WhatsApp Us (+ optional Get Quote). */
export function CtaButtons({
  location,
  whatsappMessage,
  showQuote = false,
  inverted = false,
  className,
}: {
  location: string;
  whatsappMessage?: string;
  showQuote?: boolean;
  inverted?: boolean;
  className?: string;
}) {
  const t = useTranslations("cta");
  const size = "h-12 px-5 text-base";
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", className)}>
      <Button
        asChild
        size="lg"
        className={cn(size, inverted && "bg-white text-primary hover:bg-white/90")}
      >
        <CtaLink href={telLink()} event="click_call" location={location}>
          <Phone className="size-5" aria-hidden="true" />
          {t("callNow")}
        </CtaLink>
      </Button>
      <Button
        asChild
        size="lg"
        className={cn(size, "bg-brand text-brand-foreground hover:bg-brand/90")}
      >
        <CtaLink
          href={whatsappLink(whatsappMessage ?? t("whatsappMessage"))}
          event="click_whatsapp"
          location={location}
          external
        >
          <WhatsAppIcon className="size-5" />
          {t("whatsapp")}
        </CtaLink>
      </Button>
      {showQuote ? (
        <Button
          asChild
          size="lg"
          variant="outline"
          className={cn(
            size,
            inverted &&
              "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white",
          )}
        >
          <TrackedNavLink href="/quote" event="click_quote" location={location}>
            <FileText className="size-5" aria-hidden="true" />
            {t("getQuote")}
          </TrackedNavLink>
        </Button>
      ) : null}
    </div>
  );
}
