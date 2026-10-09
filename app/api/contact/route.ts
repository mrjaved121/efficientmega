import { NextResponse } from "next/server";
import { Resend } from "resend";
import { apiEnquirySchema } from "@/lib/validation";
import { getService } from "@/data/services";
import { siteConfig } from "@/lib/site-config";

// ---- Basic in-memory rate limit (per IP). Good enough for a single instance;
// use Upstash / Vercel KV for multi-region production if spam becomes an issue.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const hits = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    if (hits.size > 5000) {
      for (const [key, v] of hits) if (v.reset < now) hits.delete(key);
    }
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

function escapeHtml(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const parsed = apiEnquirySchema.safeParse(body);
  if (!parsed.success) {
    // Honeypot filled → pretend success so bots don't retry
    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      (body as { website?: string }).website
    ) {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const data = parsed.data;
  const serviceName = getService(data.service)?.title.en ?? data.service;

  const rows: [string, string | undefined][] = [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email || "—"],
    ["Service", serviceName],
    ["Customer type", data.customerType],
    ["Urgency", data.urgency],
    ["Language", data.locale],
    ["Source", data.source],
    ["Message", data.message || "—"],
  ];
  const text = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  const html = `<h2>New website enquiry</h2><table cellpadding="6">${rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v!).replace(/\n/g, "<br>")}</td></tr>`,
    )
    .join("")}</table>`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Development fallback: log instead of failing so the form can be tested locally.
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set — enquiry logged instead:\n" + text);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[contact] RESEND_API_KEY is not configured");
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Website <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || siteConfig.email,
      replyTo: data.email || undefined,
      subject: `New enquiry: ${serviceName} — ${data.name}`,
      text,
      html,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send email", err);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
