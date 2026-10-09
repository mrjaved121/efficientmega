import { useTranslations } from "next-intl";
import { CtaLink } from "@/components/cta-link";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { whatsappLink } from "@/lib/site-config";

/** Floating WhatsApp button on every page (sits above the mobile bottom bar). */
export function FloatingWhatsApp() {
  const t = useTranslations("cta");
  return (
    <CtaLink
      href={whatsappLink(t("whatsappMessage"))}
      event="click_whatsapp"
      location="floating_button"
      external
      aria-label={t("chatOnWhatsapp")}
      title={t("chatOnWhatsapp")}
      className="fixed end-4 bottom-20 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white transition-transform hover:scale-105 focus-visible:ring-primary focus-visible:outline-none lg:end-6 lg:bottom-6"
    >
      <WhatsAppIcon className="size-8" />
    </CtaLink>
  );
}
