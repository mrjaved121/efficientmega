"use client";

import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { enquirySchema, type EnquiryInput } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";
import { Field } from "./field";
import { FormError, FormSuccess, Honeypot } from "./form-status";
import { submitEnquiry, type SubmitResult } from "./submit-enquiry";

export type ServiceOption = { value: string; label: string };

export function ContactForm({
  services,
  defaultService = "",
  source = "contact",
}: {
  services: ServiceOption[];
  defaultService?: string;
  source?: string;
}) {
  const t = useTranslations("form");
  const locale = useLocale() as "en" | "ar";
  const uid = useId();
  const [status, setStatus] = useState<SubmitResult | null>(null);

  const defaults: EnquiryInput = {
    name: "",
    phone: "",
    email: "",
    service: defaultService,
    message: "",
    website: "",
    locale,
    source,
  };

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({ resolver: zodResolver(enquirySchema), defaultValues: defaults });

  const onSubmit = async (data: EnquiryInput) => {
    setStatus(null);
    const result = await submitEnquiry(data);
    setStatus(result);
    if (result === "success") {
      trackEvent("form_submit", { form: source, service: data.service });
      reset(defaults);
    }
  };

  if (status === "success") return <FormSuccess onReset={() => setStatus(null)} />;

  const id = (name: string) => `${uid}-${name}`;
  const a11y = (name: keyof EnquiryInput) => ({
    id: id(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-4">
      <Honeypot {...register("website")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id("name")} label={t("name")} error={errors.name?.message}>
          <Input
            {...a11y("name")}
            {...register("name")}
            autoComplete="name"
            placeholder={t("namePlaceholder")}
            className="h-11"
          />
        </Field>
        <Field id={id("phone")} label={t("phone")} error={errors.phone?.message}>
          <Input
            {...a11y("phone")}
            {...register("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder={t("phonePlaceholder")}
            className="h-11 rtl:text-right"
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={id("email")}
          label={t("email")}
          hint={t("emailOptional")}
          error={errors.email?.message}
        >
          <Input
            {...a11y("email")}
            {...register("email")}
            type="email"
            autoComplete="email"
            dir="ltr"
            placeholder={t("emailPlaceholder")}
            className="h-11 rtl:text-right"
          />
        </Field>
        <Field id={id("service")} label={t("service")} error={errors.service?.message}>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger {...a11y("service")} onBlur={field.onBlur} className="h-11! w-full">
                  <SelectValue placeholder={t("selectService")} />
                </SelectTrigger>
                <SelectContent position="popper">
                  {services.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                  <SelectItem value="other">{t("otherService")}</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>
      <Field id={id("message")} label={t("message")} error={errors.message?.message}>
        <Textarea
          {...a11y("message")}
          {...register("message")}
          rows={4}
          placeholder={t("messagePlaceholder")}
          className="min-h-28"
        />
      </Field>
      {status ? <FormError status={status} /> : null}
      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="h-12 w-full text-base sm:w-auto sm:px-8"
      >
        {isSubmitting ? (
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-5 rtl:-scale-x-100" aria-hidden="true" />
        )}
        {isSubmitting ? t("sending") : t("submit")}
      </Button>
      <p className="text-xs text-muted-foreground">{t("privacyNote")}</p>
    </form>
  );
}
