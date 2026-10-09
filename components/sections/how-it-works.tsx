import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "./section-heading";

export function HowItWorks() {
  const t = useTranslations("home.how");
  const steps = [1, 2, 3, 4].map((n) => ({
    n,
    title: t(`step${n}Title` as "step1Title"),
    desc: t(`step${n}Desc` as "step1Desc"),
  }));
  return (
    <section aria-labelledby="how-heading" className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading id="how-heading" title={t("title")} subtitle={t("subtitle")} />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.n}>
              <FadeIn delay={i * 0.08} className="relative h-full rounded-xl border bg-card p-6">
                <span
                  aria-hidden="true"
                  className="mb-4 grid size-11 place-items-center rounded-full bg-primary text-lg font-bold text-primary-foreground"
                >
                  {step.n}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
