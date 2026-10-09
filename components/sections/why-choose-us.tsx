import { useTranslations } from "next-intl";
import { Eye, Layers, Users, Zap } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "./section-heading";

export function WhyChooseUs() {
  const t = useTranslations("home.why");
  const items = [
    { icon: Zap, title: t("fastTitle"), desc: t("fastDesc") },
    { icon: Users, title: t("teamTitle"), desc: t("teamDesc") },
    { icon: Layers, title: t("roofTitle"), desc: t("roofDesc") },
    { icon: Eye, title: t("transparentTitle"), desc: t("transparentDesc") },
  ];
  return (
    <section aria-labelledby="why-heading" className="bg-muted/50 py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading id="why-heading" title={t("title")} subtitle={t("subtitle")} />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, desc }, i) => (
            <li key={title}>
              <FadeIn
                delay={i * 0.06}
                className="h-full rounded-xl bg-card p-6 text-center shadow-xs ring-1 ring-border"
              >
                <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-brand/10 text-brand">
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
