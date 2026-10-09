import { z } from "zod";

/**
 * Shared enquiry schema (client + API route).
 * Error messages are translation keys under `form.errors`.
 */
export const baseEnquirySchema = z.object({
  name: z.string().trim().min(2, "nameRequired").max(100, "nameRequired"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "phoneInvalid"),
  email: z.union([z.literal(""), z.email("emailInvalid").max(150, "emailInvalid")]),
  service: z.string().trim().min(1, "serviceRequired").max(100),
  message: z.string().trim().max(3000, "messageShort"),
  // Extra fields used by the quote form (optional)
  customerType: z.enum(["individual", "company"]).optional(),
  urgency: z.enum(["asap", "week", "flexible"]).optional(),
  locale: z.enum(["en", "ar"]).optional(),
  source: z.string().max(50).optional(),
  // Honeypot: must stay empty
  website: z.string().max(0).optional(),
});

/** Contact / service enquiry form: message is required. */
export const enquirySchema = baseEnquirySchema.extend({
  message: z.string().trim().min(10, "messageShort").max(3000, "messageShort"),
});

/** Quote form: details are optional (service + urgency already give context). */
export const quoteSchema = baseEnquirySchema;

/** API accepts either form. */
export const apiEnquirySchema = baseEnquirySchema;

export type EnquiryInput = z.infer<typeof baseEnquirySchema>;

export type ErrorKey =
  "nameRequired" | "phoneInvalid" | "emailInvalid" | "serviceRequired" | "messageShort";
