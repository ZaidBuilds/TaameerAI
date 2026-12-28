// Single source of truth. Rename the brand here only.
export const site = {
  name: "Pellworth",
  shortName: "Pellworth",
  domain: "pellworthhq.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pellworthhq.com",
  category: "B2B AI Systems & Ops",
  tagline: "Production systems for agencies that ship client work.",
  title: "Production systems for 5–30 person B2B agencies.",
  metaTitle: "B2B AI Systems & Ops for Agencies",
  sub: "Pellworth builds lead intake, client onboarding, and weekly reporting for recruiting, performance marketing, leadgen, and dev studios. Shipped in 7–10 days. Fixed price in USD.",
  nameStory: "Pellworth is a B2B AI Systems & Ops agency. We build the production systems a 5–30 person agency runs between the first lead and the weekly client report.",
  usp: "Three production systems, a fixed USD build, and care after launch.",
  mission:
    "We help 5–30 person B2B agencies stop running intake, onboarding, and reporting by hand. We audit the workflow, ship the system in 7–10 days, and keep it running.",
  cta: "Book a 15-Min AI Ops Audit",
  ctaShort: "Book a 15-Min AI Ops Audit",
  calendly: "https://calendly.com/collab-zaidbuilds/30min",
  description:
    "Pellworth is a B2B AI Systems & Ops agency for 5–30 person recruiting, performance marketing, leadgen, and dev studios. Lead intake, client onboarding, and weekly reporting, shipped in 7–10 days.",
  responseTime: "within 5 minutes",
  capacityNote: "4 new client builds per month",
  guarantee:
    "Fixed scope in writing. 50% to start, 50% on delivery. If the agreed system is not in production within 10 working days of kickoff and access, the first month of care is waived.",
  founder: "Mohd Zaid",
  founderHandle: "@zaidbuilds",
  email: "collab.zaidbuilds@gmail.com",
  // WhatsApp number in international format without "+", e.g. "9198XXXXXXXX".
  // Empty = the site falls back to email / /whatsapp until set here or in NEXT_PUBLIC_WHATSAPP_NUMBER.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919528386635").replace(/\D/g, ""),
  rayDemoPhone: (process.env.NEXT_PUBLIC_RAY_DEMO_NUMBER ?? "").replace(/\D/g, ""),
  socials: [] as { label: string; href: string }[],
  founderSocials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/zaidbuilds" },
    { label: "X", href: "https://x.com/ZaidBuildsai" },
    { label: "YouTube", href: "https://www.youtube.com/@zaidbuilds" },
    { label: "GitHub", href: "https://github.com/ZaidBuilds" },
  ],
  founderUrl: "https://zaidbuilds.netlify.app",
  location: "Meerut, Uttar Pradesh, India",
  // Primary CTAs open the 15-minute AI Ops Audit calendar.
  bookHref: "https://calendly.com/collab-zaidbuilds/30min",
  nav: [
    { label: "Systems", href: "/services" },
    { label: "Agencies", href: "/industries" },
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/#pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

/** wa.me link with an optional prefilled message. Null when no number is set. */
export function whatsappLink(text = "Hi Pellworth, I'd like to book a 15-minute AI Ops Audit.") {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Human-readable WhatsApp number, e.g. +91 98765 43210. */
export function whatsappDisplay() {
  const n = site.whatsapp;
  if (!n) return null;
  if (n.startsWith("91") && n.length === 12) return `+91 ${n.slice(2, 7)} ${n.slice(7)}`;
  return `+${n}`;
}

export type Currency = "USD";

export function formatPrice(value: number, currency: Currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
