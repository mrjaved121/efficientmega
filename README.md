# Efficient Mega Business Services — Website

Bilingual (English / Arabic, full RTL) marketing website for a UAE business services & typing centre.
Built with **Next.js 16 (App Router)**, TypeScript, Tailwind CSS v4, shadcn/ui, next-intl, react-hook-form + zod and Resend.

All pages are statically generated (SSG) for both languages, so the site is fast and cheap to host on Vercel.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000  → redirects to /en
```

| Command          | What it does                                  |
| ---------------- | --------------------------------------------- |
| `npm run dev`    | Start the development server                  |
| `npm run build`  | Production build (type-checks + static pages) |
| `npm run start`  | Serve the production build                    |
| `npm run lint`   | ESLint                                        |
| `npm run format` | Prettier (with Tailwind class sorting)        |

Requires Node.js 20.9+.

---

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable                    | Required | Description                                                                             |
| --------------------------- | -------- | --------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | yes      | Production URL, e.g. `https://www.efficientmega.ae` (canonical URLs, sitemap, OG, hreflang) |
| `RESEND_API_KEY`            | yes\*    | API key from [resend.com](https://resend.com) — needed for the contact & quote forms    |
| `CONTACT_TO_EMAIL`          | yes      | Inbox that receives enquiries                                                           |
| `CONTACT_FROM_EMAIL`        | yes      | Verified sender in Resend, e.g. `Website <noreply@efficientmega.ae>`                    |
| `NEXT_PUBLIC_GA4_ID`        | no       | GA4 measurement ID (`G-XXXX`). Script only loads when set                               |
| `NEXT_PUBLIC_META_PIXEL_ID` | no       | Meta Pixel ID. Script only loads when set                                               |

\* In development, if `RESEND_API_KEY` is empty the form still "succeeds" and the enquiry is printed to the terminal.
In production it returns an error (so leads are never silently lost) and visitors are asked to call / WhatsApp instead.

---

## Editing business information

**Everything about the business lives in one file: [`lib/site-config.ts`](lib/site-config.ts)**

- Business name (EN/AR), city, full address (EN/AR)
- Phone numbers, WhatsApp number, email
- Working hours (schema.org format + display text)
- Google Maps link + embed URL, map coordinates (used in LocalBusiness schema)
- Production domain

> Tip — exact map pin: open your Google Business Profile → **Share → Embed a map**, copy the iframe `src`
> into `googleMapsEmbedUrl`, and update `geo.latitude` / `geo.longitude`.

## Editing services

Services are typed data in [`data/services.ts`](data/services.ts). Each service has:
`slug`, `icon`, `title`, `shortDescription`, `fullDescription`, `keyword` (local SEO phrase), `subServices`,
`requiredDocuments`, `process` steps, `faqs` and `related` slugs — each text field in both `en` and `ar`.

- Add a service → add an object to the array. Its page (`/en/services/<slug>` and `/ar/services/<slug>`),
  sitemap entry, footer link, form option and JSON-LD are generated automatically.
- Icons: pick a key from `components/service-icon.tsx` (add new lucide icons there).
- **Do not add prices, government fees or processing times** — the site tells visitors to contact you for current fees.

## Editing page text / translations

All UI text is in [`messages/en.json`](messages/en.json) and [`messages/ar.json`](messages/ar.json)
(home sections, FAQs, testimonials, about, legal pages, form labels, SEO titles…). Keys are type-checked —
a missing key fails the build.

## Images

- **Hero & About visual** — `components/sections/hero-visual.tsx`: a code-built illustration (Dubai skyline +
  application-status cards). It is translated and RTL-aware and needs no stock-photo licence.
  To use a real photo instead, put it in `public/images/` and replace `<HeroVisual />` with
  `<Image src="/images/your-photo.jpg" alt="…" width={1280} height={1024} priority />` (next/image).
- **Logo** — the header/footer logo mark is in `components/layout/logo.tsx`; `public/images/logo.svg` is used in schema.org data.
- **Favicon** — `app/favicon.ico`.
- **Share image** — the Open Graph / Twitter image is generated from `app/[locale]/opengraph-image.tsx`.

---

## Project structure

```
app/
  [locale]/                 en + ar routes (root layout sets lang/dir, fonts, header/footer)
    page.tsx                Home
    services/               Services overview (+ search) and [slug] detail pages
    about/ contact/ quote/  About, Contact (form + map), multi-step quote
    privacy/ terms/         Legal pages
    not-found.tsx           Custom 404
    opengraph-image.tsx     Generated OG/Twitter image
  api/contact/route.ts      Form handler → Resend (honeypot + rate limit)
  sitemap.ts, robots.ts     SEO (both languages + hreflang)
components/
  ui/                       shadcn/ui primitives
  layout/                   Header, footer, mobile menu, floating WhatsApp, mobile CTA bar
  sections/                 Reusable page sections (hero, services grid, FAQ, CTA, map…)
  forms/                    Contact form, quote form, services search
data/services.ts            Service catalogue
i18n/                       next-intl routing / request config
lib/                        site-config, SEO + JSON-LD helpers, analytics, validation
messages/                   en.json, ar.json
proxy.ts                    Locale detection / redirects (Next 16 "proxy" = middleware)
```

## SEO

- Per-page titles/descriptions targeting local keywords (e.g. "Typing Centre … in Dubai", "PRO services in Dubai")
- Canonical + `hreflang` (en, ar, x-default) on every page; `sitemap.xml` includes both languages
- JSON-LD: `ProfessionalService` (LocalBusiness: address, geo, hours, phone) on every page,
  `Service` + `FAQPage` + `BreadcrumbList` on service pages, `FAQPage` on home
- One H1 per page, internal links between related services

## Conversion tracking

`lib/analytics.ts` → `trackEvent()` sends to GA4 (`gtag`) and Meta Pixel (`fbq`) when configured.
Tracked events: `click_call`, `click_whatsapp`, `click_email`, `click_directions`, `click_quote`, `form_submit` (with a `location` param).

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project → Import** the repo (framework is auto-detected).
3. Add the environment variables above (Production + Preview).
4. Deploy, then add your domain under **Settings → Domains** and set `NEXT_PUBLIC_SITE_URL` to it.
5. In Resend, verify your sending domain and use it in `CONTACT_FROM_EMAIL`.
6. Submit `https://<domain>/sitemap.xml` in Google Search Console, and link the site from your Google Business Profile.

> The contact-form rate limiter is in-memory (per server instance). For heavier spam protection on Vercel,
> swap it for Upstash Redis / Vercel KV, or add Cloudflare Turnstile.
