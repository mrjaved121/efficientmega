import { CtaButtons } from "./cta-buttons";

export function CtaSection({
  title,
  subtitle,
  location,
}: {
  title: string;
  subtitle: string;
  location: string;
}) {
  return (
    <section aria-labelledby="final-cta" className="py-16 sm:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 text-center text-white sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.25),transparent_55%)]"
          />
          <div className="relative">
            <h2 id="final-cta" className="text-2xl font-bold text-balance sm:text-3xl">
              {title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">{subtitle}</p>
            <CtaButtons location={location} showQuote inverted className="mt-7 justify-center" />
          </div>
        </div>
      </div>
    </section>
  );
}
