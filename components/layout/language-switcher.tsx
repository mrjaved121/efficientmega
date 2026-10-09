"use client";

import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const target = locale === "ar" ? "en" : "ar";
  return (
    <Link
      href={pathname}
      locale={target}
      hrefLang={target}
      aria-label={t("switchLanguageLabel")}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-primary",
        className,
      )}
    >
      <Globe className="size-4" aria-hidden="true" />
      <span lang={target}>{t("switchLanguage")}</span>
    </Link>
  );
}
