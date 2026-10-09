import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { CtaButtons } from "./cta-buttons";

/** Hero band for inner pages: breadcrumbs, H1, subtitle and above-the-fold CTAs. */
export function PageHero({
  title,
  subtitle,
  breadcrumbs,
  breadcrumbLabel = "Breadcrumb",
  location,
  whatsappMessage,
  showCtas = true,
  children,
}: {
  title: string;
  subtitle?: string;
  breadcrumbs?: Crumb[];
  breadcrumbLabel?: string;
  location: string;
  whatsappMessage?: string;
  showCtas?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.14),transparent_60%)]"
      />
      <div className="relative container-page py-10 sm:py-14 lg:py-16">
        {breadcrumbs ? (
          <div className="mb-5">
            <Breadcrumbs items={breadcrumbs} label={breadcrumbLabel} />
          </div>
        ) : null}
        {children}
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-base text-pretty text-white/85 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
        {showCtas ? (
          <CtaButtons
            location={location}
            whatsappMessage={whatsappMessage}
            inverted
            className="mt-7"
          />
        ) : null}
      </div>
    </section>
  );
}
