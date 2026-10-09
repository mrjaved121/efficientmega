"use client";

import { trackEvent, type CtaEvent } from "@/lib/analytics";

type Props = React.ComponentProps<"a"> & {
  event: CtaEvent;
  location: string;
  external?: boolean;
};

/** Anchor that fires an analytics event on click (call / WhatsApp / email / directions). */
export function CtaLink({ event, location, external, onClick, ...props }: Props) {
  return (
    <a
      {...props}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => {
        trackEvent(event, { location });
        onClick?.(e);
      }}
    />
  );
}
