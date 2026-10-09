import { useTranslations } from "next-intl";
import { Quote, Star } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "./section-heading";

type Testimonial = { quote: string; name: string; role: string };

export function Testimonials() {
  const t = useTranslations("home.testimonials");
  const items = t.raw("items") as Testimonial[];
  return (
    <section aria-labelledby="testimonials-heading" className="py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading id="testimonials-heading" title={t("title")} subtitle={t("subtitle")} />
        {/* PLACEHOLDER: sample testimonials — replace in messages/*.json with real reviews */}
        <p className="mx-auto -mt-6 mb-8 w-fit rounded-md bg-amber-100 px-3 py-1 text-center text-xs font-medium text-amber-900">
          {t("placeholderNote")}
        </p>
        <ul className="grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <li key={i}>
              <FadeIn delay={i * 0.08} className="h-full">
                <figure className="flex h-full flex-col rounded-xl border bg-card p-6">
                  <Quote className="size-8 text-primary/20 rtl:-scale-x-100" aria-hidden="true" />
                  <div className="mt-2 flex gap-0.5 text-amber-500" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-3 flex-1 text-foreground/90">“{item.quote}”</blockquote>
                  <figcaption className="mt-5 border-t pt-4">
                    <span className="block font-semibold">{item.name}</span>
                    <span className="text-sm text-muted-foreground">{item.role}</span>
                  </figcaption>
                </figure>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
