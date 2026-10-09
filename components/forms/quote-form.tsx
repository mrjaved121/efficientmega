"use client";

import { useId, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { quoteSchema, type EnquiryInput } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Field } from "./field";
import { FormError, FormSuccess, Honeypot } from "./form-status";
import { submitEnquiry, type SubmitResult } from "./submit-enquiry";
import type { ServiceOption } from "./contact-form";

const STEP_FIELDS: (keyof EnquiryInput)[][] = [
  ["service"],
  ["customerType", "urgency", "message"],
  ["name", "phone", "email"],
];

export function QuoteForm({
  services,
  defaultService = "",
}: {
  services: ServiceOption[];
  defaultService?: string;
}) {
  const t = useTranslations();
  const locale = useLocale() as "en" | "ar";
  const uid = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(defaultService ? 1 : 0);
  const [status, setStatus] = useState<SubmitResult | null>(null);

  const defaults: EnquiryInput = {
    service: defaultService,
    customerType: "individual",
    urgency: "asap",
    message: "",
    name: "",
    phone: "",
    email: "",
    website: "",
    locale,
    source: "quote",
  };

  const {
    register,
    handleSubmit,
    trigger,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({ resolver: zodResolver(quoteSchema), defaultValues: defaults });
  const [selectedService, customerType, urgency] = useWatch({
    control,
    name: ["service", "customerType", "urgency"],
  });

  const goTo = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const next = async () => {
    if (await trigger(STEP_FIELDS[step])) goTo(step + 1);
  };

  const onSubmit = async (data: EnquiryInput) => {
    setStatus(null);
    const result = await submitEnquiry(data);
    setStatus(result);
    if (result === "success") {
      trackEvent("form_submit", { form: "quote", service: data.service });
      reset(defaults);
      setStep(0);
    }
  };

  if (status === "success") return <FormSuccess onReset={() => setStatus(null)} />;

  const steps = [t("quote.stepService"), t("quote.stepDetails"), t("quote.stepContact")];
  const id = (name: string) => `${uid}-${name}`;
  const a11y = (name: keyof EnquiryInput) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });

  const choice = (active: boolean) =>
    cn(
      "flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-start text-sm font-medium transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50",
      active
        ? "border-primary bg-secondary text-primary"
        : "hover:border-primary/40 hover:bg-muted",
    );

  return (
    <form
      onSubmit={(e) => {
        if (step < steps.length - 1) {
          e.preventDefault();
          void next();
          return;
        }
        void handleSubmit(onSubmit)(e);
      }}
      noValidate
      className="relative"
    >
      <Honeypot {...register("website")} />

      {/* Progress */}
      <ol
        className="mb-8 grid grid-cols-3 gap-2"
        aria-label={t("quote.stepOf", { current: step + 1, total: steps.length })}
      >
        {steps.map((label, i) => (
          <li key={label} className="flex flex-col gap-2">
            <span
              className={cn("h-1.5 rounded-full", i <= step ? "bg-primary" : "bg-muted")}
              aria-hidden="true"
            />
            <span
              className={cn(
                "flex items-center gap-1 text-xs font-medium sm:text-sm",
                i === step ? "text-primary" : "text-muted-foreground",
              )}
              aria-current={i === step ? "step" : undefined}
            >
              {i < step ? <Check className="size-4 text-brand" aria-hidden="true" /> : null}
              {label}
            </span>
          </li>
        ))}
      </ol>

      <p className="mb-1 text-sm text-muted-foreground">
        {t("quote.stepOf", { current: step + 1, total: steps.length })}
      </p>

      {step === 0 ? (
        <fieldset>
          <legend className="mb-4">
            <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold outline-none">
              {t("quote.chooseService")}
            </h2>
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[...services, { value: "other", label: t("form.otherService") }].map((s) => (
              <label key={s.value} className={choice(selectedService === s.value)}>
                <input
                  type="radio"
                  value={s.value}
                  {...register("service")}
                  className="size-4 accent-primary"
                />
                {s.label}
              </label>
            ))}
          </div>
          {errors.service?.message ? (
            <p role="alert" className="mt-3 text-sm text-destructive">
              {t(`form.errors.${errors.service.message}` as "form.errors.serviceRequired")}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      {step === 1 ? (
        <div className="space-y-6">
          <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold outline-none">
            {t("quote.detailsTitle")}
          </h2>
          <fieldset>
            <legend className="mb-3 text-sm font-medium">{t("quote.customerType")}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {(["individual", "company"] as const).map((v) => (
                <label key={v} className={choice(customerType === v)}>
                  <input
                    type="radio"
                    value={v}
                    checked={customerType === v}
                    onChange={() => setValue("customerType", v)}
                    name={id("customerType")}
                    className="size-4 accent-primary"
                  />
                  {t(`quote.${v}`)}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-sm font-medium">{t("quote.urgency")}</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  ["asap", "urgencyAsap"],
                  ["week", "urgencyWeek"],
                  ["flexible", "urgencyFlexible"],
                ] as const
              ).map(([v, key]) => (
                <label key={v} className={choice(urgency === v)}>
                  <input
                    type="radio"
                    value={v}
                    checked={urgency === v}
                    onChange={() => setValue("urgency", v)}
                    name={id("urgency")}
                    className="size-4 accent-primary"
                  />
                  {t(`quote.${key}`)}
                </label>
              ))}
            </div>
          </fieldset>
          <Field
            id={id("message")}
            label={t("form.message")}
            hint={t("form.emailOptional")}
            error={errors.message?.message}
          >
            <Textarea
              {...a11y("message")}
              {...register("message")}
              rows={4}
              placeholder={t("quote.detailsPlaceholder")}
            />
          </Field>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-4">
          <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold outline-none">
            {t("quote.contactTitle")}
          </h2>
          <Field id={id("name")} label={t("form.name")} error={errors.name?.message}>
            <Input
              {...a11y("name")}
              {...register("name")}
              autoComplete="name"
              placeholder={t("form.namePlaceholder")}
              className="h-11"
            />
          </Field>
          <Field id={id("phone")} label={t("form.phone")} error={errors.phone?.message}>
            <Input
              {...a11y("phone")}
              {...register("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              placeholder={t("form.phonePlaceholder")}
              className="h-11 rtl:text-right"
            />
          </Field>
          <Field
            id={id("email")}
            label={t("form.email")}
            hint={t("form.emailOptional")}
            error={errors.email?.message}
          >
            <Input
              {...a11y("email")}
              {...register("email")}
              type="email"
              autoComplete="email"
              dir="ltr"
              placeholder={t("form.emailPlaceholder")}
              className="h-11 rtl:text-right"
            />
          </Field>
          {status ? <FormError status={status} /> : null}
        </div>
      ) : null}

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {step > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-12 px-6"
            onClick={() => goTo(step - 1)}
          >
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
            {t("quote.back")}
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit" size="lg" disabled={isSubmitting} className="h-12 px-8 text-base">
          {isSubmitting ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
          {step < steps.length - 1
            ? t("quote.next")
            : isSubmitting
              ? t("form.sending")
              : t("quote.submit")}
          {step < steps.length - 1 ? (
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          ) : null}
        </Button>
      </div>
      {step === steps.length - 1 ? (
        <p className="mt-4 text-xs text-muted-foreground">{t("form.privacyNote")}</p>
      ) : null}
    </form>
  );
}
