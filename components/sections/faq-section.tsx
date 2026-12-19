import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "./section-heading";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="rounded-xl border bg-card px-5">
      {items.map((item, i) => (
        <AccordionItem key={i} value={`faq-${i}`}>
          <AccordionTrigger className="py-4 text-start text-base font-semibold">
            {item.q}
          </AccordionTrigger>
          {/* forceMount keeps every answer in the page HTML (hidden until opened), so Google and AI search can read it. */}
          <AccordionContent forceMount className="text-base text-muted-foreground">
            {item.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function FaqSection({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section aria-labelledby="faq-heading" className="bg-muted/50 py-16 sm:py-20">
      <div className="container-page max-w-3xl">
        <SectionHeading id="faq-heading" title={title} />
        <FaqList items={items} />
      </div>
    </section>
  );
}
