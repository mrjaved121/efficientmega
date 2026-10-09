import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function Logo({ className, inverted }: { className?: string; inverted?: boolean }) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("nav");
  return (
    <Link
      href="/"
      aria-label={t("logoAlt", { name: siteConfig.name[locale] })}
      className={cn("flex items-center gap-2.5 rounded-md", className)}
    >
      {/* PLACEHOLDER logo mark — replace with the real logo (e.g. /public/images/logo.svg via next/image) */}
      <span
        aria-hidden="true"
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-lg text-base font-bold",
          inverted ? "bg-white text-primary" : "bg-primary text-primary-foreground",
        )}
      >
        EM
      </span>
      <span className="flex flex-col leading-tight">
        <span className={cn("text-base font-bold", inverted ? "text-white" : "text-primary")}>
          {siteConfig.shortName[locale]}
        </span>
        <span className={cn("text-xs", inverted ? "text-white/75" : "text-muted-foreground")}>
          {t("logoSub")}
        </span>
      </span>
    </Link>
  );
}
