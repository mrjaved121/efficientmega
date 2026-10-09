import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  subtitle,
  id,
  align = "center",
  className,
}: {
  title: string;
  subtitle?: string;
  id?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-start",
        className,
      )}
    >
      <h2
        id={id}
        className="text-2xl font-bold tracking-tight text-balance text-primary sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle ? <p className="mt-3 text-pretty text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}
