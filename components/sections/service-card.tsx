import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ServiceIcon } from "@/components/service-icon";
import type { Service } from "@/data/services";
import type { AppLocale } from "@/i18n/routing";

export function ServiceCard({
  service,
  locale,
  learnMore,
  headingLevel = "h3",
}: {
  service: Service;
  locale: AppLocale;
  learnMore: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-xl border bg-card p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <span className="mb-4 grid size-12 place-items-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <ServiceIcon name={service.icon} className="size-6" />
      </span>
      <Heading className="text-lg font-semibold text-foreground">{service.title[locale]}</Heading>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">
        {service.shortDescription[locale]}
      </p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
        {learnMore}
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
