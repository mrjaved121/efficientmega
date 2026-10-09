"use client";

import { useTranslations } from "next-intl";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SubmitResult } from "./submit-enquiry";

export function FormSuccess({ onReset }: { onReset: () => void }) {
  const t = useTranslations("form");
  return (
    <div role="status" className="rounded-xl border border-brand/30 bg-brand/5 p-6 text-center">
      <CheckCircle2 className="mx-auto size-12 text-brand" aria-hidden="true" />
      <h3 className="mt-3 text-xl font-semibold">{t("successTitle")}</h3>
      <p className="mt-2 text-muted-foreground">{t("successBody")}</p>
      <Button variant="outline" size="lg" className="mt-5 h-10" onClick={onReset}>
        {t("sendAnother")}
      </Button>
    </div>
  );
}

export function FormError({ status }: { status: Exclude<SubmitResult, "success"> }) {
  const t = useTranslations("form");
  return (
    <div
      role="alert"
      className="flex gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm"
    >
      <AlertCircle className="size-5 shrink-0 text-destructive" aria-hidden="true" />
      <div>
        <p className="font-semibold text-destructive">{t("errorTitle")}</p>
        <p className="text-foreground/80">
          {status === "rate_limited" ? t("rateLimited") : t("errorBody")}
        </p>
      </div>
    </div>
  );
}

/** Hidden honeypot input: bots fill it, humans never see it. */
export function Honeypot(props: React.ComponentProps<"input">) {
  const t = useTranslations("form");
  return (
    <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
      <label>
        {t("honeypot")}
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}
