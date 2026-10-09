"use client";

import { useTranslations } from "next-intl";
import { Label } from "@/components/ui/label";
import type { ErrorKey } from "@/lib/validation";

/** Label + control + translated error message, wired up with aria-describedby. */
export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  const t = useTranslations("form.errors");
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
        {hint ? <span className="font-normal text-muted-foreground"> {hint}</span> : null}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {t(error as ErrorKey)}
        </p>
      ) : null}
    </div>
  );
}
