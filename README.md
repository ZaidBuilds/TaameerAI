<div align="center">

<img src="./public/brand/mark.svg" alt="Taameer AI mark" width="56" height="56" />

# Taameer AI

**Web & AI Studio — Websites that bring customers. AI that handles them.**

[![Live Site](https://img.shields.io/badge/Live-taameer--ai.netlify.app-FF4F00?style=flat-square&labelColor=15171A)](https://taameer-ai.netlify.app)
[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-15171A?style=flat-square)](https://nextjs.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-15171A?style=flat-square)](https://tailwindcss.com)
[![Static Export](https://img.shields.io/badge/Output-Static_CDN-15171A?style=flat-square)](./next.config.ts)

[Live Site](https://taameer-ai.netlify.app) · [Services](https://taameer-ai.netlify.app/services) · [Clinics](https://taameer-ai.netlify.app/industries/clinics) · [Case Studies](https://taameer-ai.netlify.app/work) · [Contact](https://taameer-ai.netlify.app/contact)

</div>

---

## Overview

**Taameer** (*construction / building*) is a web and AI engineering studio based in Meerut, India, serving businesses in India, the Gulf, the UK, and globally. Every engagement follows one workflow: **30-minute consultation → written audit within 24 hours → fixed-price build → optional monthly care.**

This repository contains the production static marketing site built with Next.js 15 App Router (`output: "export"`), Tailwind CSS v4, GSAP ScrollTrigger, Lenis, and self-hosted brand/tool assets.

---

## Services & Architecture

Six systems grouped into three pillars in [`src/config/products.ts`](./src/config/products.ts):

| Pillar | System | Route | Focus |
|---|---|---|---|
| **Get customers** | **Taameer Web** | [`/services/websites`](./src/app/services/%5Bslug%5D/page.tsx) | Fast websites and ad landing pages wired to WhatsApp & booking |
| **Answer customers** | **Taameer Voice** | [`/services/ai-voice-agents`](./src/app/services/%5Bslug%5D/page.tsx) | 24/7 Hindi & English AI receptionists + calendar booking |
| **Answer customers** | **Taameer Chat** | [`/services/whatsapp-chat-agents`](./src/app/services/%5Bslug%5D/page.tsx) | Official WhatsApp Business & website lead qualification |
| **Run the business** | **Taameer Flow** | [`/services/workflow-automation`](./src/app/services/%5Bslug%5D/page.tsx) | Self-hosted n8n pipelines across CRM, sheets, email & payments |
| **Run the business** | **Taameer Agents** | [`/services/custom-ai-agents`](./src/app/services/%5Bslug%5D/page.tsx) | Document-grounded RAG assistants with source citations |
| **Run the business** | **Taameer Apps** | [`/services/ai-web-apps`](./src/app/services/%5Bslug%5D/page.tsx) | Full-stack Next.js platforms (payments, live classes, portals) |

---

## Site Map (`41` Static Routes)

- **Home:** [`/`](./src/app/page.tsx) — Hero headline rotator, tool strip, scroll-scrubbed clinic day timeline ([`DayScrubber`](./src/components/DayScrubber.tsx)), expandable pains, services grid, 4-step process, tabbed work showcase, `INR / USD` pricing, FAQ, and Calendly micro-commitment flow ([`BookingFlow`](./src/components/BookingFlow.tsx)).
- **Services:** `/services` and `/services/[slug]` (6 pages with before/after pain tables, deliverables, and `Service` + `FAQPage` JSON-LD).
- **Industries:** `/industries`, [`/industries/clinics`](./src/app/industries/%5Bslug%5D/page.tsx) (interactive [`MissedCallCalculator`](./src/components/MissedCallCalculator.tsx) + 3 clinic packages), and `/industries/education`.
- **Work:** `/work` and `/work/[id]` (9 real builds: *Gyannova*, *Ray*, *ICanTake*, *Sea Food Bistro*, *Subharti Smart Assistant*, *JantaX*, *CoRide*, *Friday*, and *50+ automation workflows*).
- **Guides (Leak Report):** `/articles` and `/articles/[slug]` (`missed-clinic-calls`, `late-whatsapp-replies`, `appointment-no-shows`, `repeat-front-desk-questions`).
- **Company & Conversion:** `/about`, `/contact` (Netlify Form + Calendly + WhatsApp + email), `/thank-you`, `/whatsapp`, `/privacy`, `/terms`.
- **SEO & AEO:** [`/robots.txt`](./src/app/robots.ts), [`/sitemap.xml`](./src/app/sitemap.ts), [`/llms.txt`](./public/llms.txt), and `Organization` JSON-LD in [`layout.tsx`](./src/app/layout.tsx).

---

## Design Tokens

Set as CSS custom properties in [`src/app/globals.css`](./src/app/globals.css) using a Swiss construction-sheet aesthetic (zero border-radius, visible 12-column `.sheet-grid`, Geist typography):

| Token | Light | Dark | Role |
|---|---|---|---|
| `--sheet` | `#f7f7f8` | `#121416` | Page background |
| `--ink` | `#15171a` | `#ecedef` | Primary text & rules |
| `--graphite` | `#5e636b` | `#9aa0a8` | Secondary copy |
| `--rule` | `#d6d8dc` | `#2a2d31` | Structural borders & grid lines |
| `--orange` | `#ff4f00` | `#ff4f00` | Primary CTA & accent |

---

## Directory Structure

```text
site/
├── public/
│   ├── brand/          # Logo marks, PNG icons (192px, 512px)
│   ├── img/            # Pre-sized WebP screenshots & illustrations
│   ├── logos/          # Self-hosted tool SVGs (n8n, WhatsApp, Claude, Razorpay, Notion, Calendar, Next.js)
│   └── llms.txt        # AI crawler summary
├── src/
│   ├── app/            # Next.js App Router pages, sitemap, robots, icons
│   ├── components/     # UI sections, interactive scrubber, calculator, forms, Nav/Footer
│   ├── config/         # Single-source config (site, products, services, industries, cases, articles, heroPairs)
│   └── lib/            # Client scheduling utilities
├── netlify.toml        # Static build config, env defaults, CSP & security headers
└── next.config.ts      # Static export (`output: "export"`, `images: { unoptimized: true }`)
```

---

## Local Development

**Requirements:** Node.js `22+` and `npm`.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build and export static site into `out/` |
| `npm run lint` | Run ESLint (`eslint-config-next`) |
| `npx tsc --noEmit` | Run strict TypeScript type-checking |

---

## Configuration & Environment

Central site metadata lives in [`src/config/site.ts`](./src/config/site.ts) and [`netlify.toml`](./netlify.toml):

| Variable | Description | Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for sitemap, metadata & `Organization` schema | `https://taameer-ai.netlify.app` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | International digits without `+` (powers all site WhatsApp CTAs & `/whatsapp`) | `919528386635` |
| `NEXT_PUBLIC_RAY_DEMO_NUMBER` | Optional live `tel:` number for the "Call Ray now" button on `/industries/clinics` | `91XXXXXXXXXX` |

---

## Deployment

Configured for **Netlify Static Hosting** via [`netlify.toml`](./netlify.toml):

- **Build command:** `npm run build`
- **Publish directory:** `out`
- **Security headers:** Strict CSP (allowing `calendly.com` frames only), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and immutable caching for `/_next/static/*`, `/img/*`, `/logos/*`, and `/brand/*`.

```bash
npx netlify-cli deploy --prod --dir=out
```

---

## Contact

- **Founder:** Mohd Zaid ([@zaidbuilds](https://zaidbuilds.netlify.app))
- **Email:** [collab.zaidbuilds@gmail.com](mailto:collab.zaidbuilds@gmail.com)
- **Location:** Meerut, Uttar Pradesh, India
