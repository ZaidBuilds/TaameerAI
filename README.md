<div align="center">

<img src="./public/brand/mark.svg" alt="Pellworth mark" width="56" height="56" />

# Pellworth

**B2B AI Systems & Ops — Production systems for 5–30 person agencies.**

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-0A0A0A?style=flat-square)](https://nextjs.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0A0A0A?style=flat-square)](https://tailwindcss.com)
[![Static Export](https://img.shields.io/badge/Output-Static_CDN-0A0A0A?style=flat-square)](./next.config.ts)

[Systems](https://pellworthhq.com/services) · [Agencies](https://pellworthhq.com/industries) · [Work](https://pellworthhq.com/work) · [Contact](https://pellworthhq.com/contact)

</div>

---

## Overview

**Pellworth** is a B2B AI Systems & Ops agency for 5–30 person recruiting, performance marketing, leadgen, and dev studios. Every engagement follows one path: **15-minute AI Ops Audit → fixed USD build in 7–10 days → optional $400/mo care.**

This repository is the static marketing site: Next.js 15 App Router (`output: "export"`), Tailwind CSS v4, GSAP ScrollTrigger, and Lenis.

---

## Systems

| System | Route | Focus |
|---|---|---|
| **Lead Intake & Pre-Call Qualification** | [`/services/lead-intake`](./src/app/services/%5Bslug%5D/page.tsx) | Score inbound leads and book only qualified calls |
| **Client Onboarding & Workspace Automation** | [`/services/client-onboarding`](./src/app/services/%5Bslug%5D/page.tsx) | Open the workspace, checklist, and access request when a deal is signed |
| **Weekly Client Reporting & Ops Workflows** | [`/services/client-reporting`](./src/app/services/%5Bslug%5D/page.tsx) | Pull, check, and prepare the weekly client report |

Pricing: fixed build **$1,500–$2,500** (50% upfront) + **$400/mo** ongoing care.

Primary CTA: **Book a 15-Min AI Ops Audit** → [Calendly](https://calendly.com/collab-zaidbuilds/30min).

---

## Local development

```bash
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build and export the static site into `out/` |
| `npm run lint` | Run ESLint |

---

## Configuration

| Variable | Description | Example |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for sitemap, metadata and schema | `https://pellworthhq.com` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | International digits without `+` | `919528386635` |

---

## Deployment

Configured for Netlify static hosting via [`netlify.toml`](./netlify.toml):

- **Build command:** `npm run build`
- **Publish directory:** `out`
- **CSP:** `frame-src https://calendly.com` so the audit calendar can embed

---

## Contact

- **Founder:** Mohd Zaid ([@zaidbuilds](https://zaidbuilds.netlify.app))
- **Email:** [collab.zaidbuilds@gmail.com](mailto:collab.zaidbuilds@gmail.com)
- **Site:** [pellworthhq.com](https://pellworthhq.com)
