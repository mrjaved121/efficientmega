"use client";

import { useSearchParams } from "next/navigation";
import { QuoteForm } from "./quote-form";
import type { ServiceOption } from "./contact-form";

/** Reads ?service=<slug> on the client so the quote page itself stays static. */
export function QuoteFormWithParams({ services }: { services: ServiceOption[] }) {
  const param = useSearchParams().get("service") ?? "";
  const defaultService = services.some((s) => s.value === param) ? param : "";
  return <QuoteForm key={defaultService} services={services} defaultService={defaultService} />;
}
