import { useTranslations } from "next-intl";
import { FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { CtaButtons } from "@/components/sections/cta-buttons";

export default function NotFound() {
  const t = useTranslations();
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <FileQuestion className="size-16 text-primary/40" aria-hidden="true" />
      <p className="mt-4 text-sm font-semibold tracking-widest text-primary">404</p>
      <h1 className="mt-2 text-3xl font-bold text-primary sm:text-4xl">{t("notFound.title")}</h1>
      <p className="mt-3 max-w-md text-muted-foreground">{t("notFound.body")}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg" className="h-12 px-6">
          <Link href="/">{t("notFound.home")}</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 px-6">
          <Link href="/services">{t("notFound.services")}</Link>
        </Button>
      </div>
      <CtaButtons location="404" className="mt-6 justify-center" />
    </section>
  );
}
