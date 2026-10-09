import type { EnquiryInput } from "@/lib/validation";

export type SubmitResult = "success" | "error" | "rate_limited";

export async function submitEnquiry(data: EnquiryInput): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.status === 429) return "rate_limited";
    return res.ok ? "success" : "error";
  } catch {
    return "error";
  }
}
