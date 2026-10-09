"use client";

import { Link } from "@/i18n/navigation";
import { trackEvent, type CtaEvent } from "@/lib/analytics";

type Props = React.ComponentProps<typeof Link> & { event: CtaEvent; location: string };

/** Internal (locale-aware) link that fires an analytics event, e.g. "Get Quote" buttons. */
export function TrackedNavLink({ event, location, onClick, ...props }: Props) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        trackEvent(event, { location });
        onClick?.(e);
      }}
    />
  );
}
