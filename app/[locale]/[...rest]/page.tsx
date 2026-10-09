import { notFound } from "next/navigation";

// Catch-all so unknown localised URLs render app/[locale]/not-found.tsx inside the site layout.
export default function CatchAll() {
  notFound();
}
