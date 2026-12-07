// Single source of truth. Rename the brand here only.
export const site = {
  name: "Taameer Studio",
  shortName: "Taameer",
  domain: "taameer.ai",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://taameerstudio.netlify.app",
  category: "Web & AI studio",
  tagline: "We build what runs your business.",
  title: "Websites that bring customers. AI that handles them.",
  metaTitle: "Web & AI Studio in India | Websites, AI Agents & Automation",
  sub: "Taameer builds websites, AI agents and automations for growing businesses. We audit first, price upfront and keep it running after launch.",
  nameStory: "Taameer is a web and AI studio. We build the websites, AI agents and automations your business runs on.",
  usp: "One team builds your website, your AI agents and your automations: audited first, priced upfront, run after launch.",
  mission:
    "We help growing businesses win more customers and lose less time. We audit how they run, then build and run the websites and AI systems that do the work.",
  cta: "Get a free audit",
  ctaShort: "Free audit",
  calendly: "https://calendly.com/collab-zaidbuilds/30min",
  description:
    "Taameer is a web & AI studio in India. We build websites, AI voice and WhatsApp agents, workflow automations and AI web apps for growing businesses.",
  responseTime: "within 5 minutes",
  capacityNote: "4 new client builds per month",
  guarantee:
    "14-day conditional go-live guarantee: if your system is not live and booking test slots within 14 days of kickoff, we waive your first month's care fee (requires script and access approval within 48 hours).",
  founder: "Mohd Zaid",
  founderHandle: "@zaidbuilds",
  email: "collab.zaidbuilds@gmail.com",
  // WhatsApp number in international format without "+", e.g. "9198XXXXXXXX".
  // Empty = the site falls back to email / /whatsapp until set here or in NEXT_PUBLIC_WHATSAPP_NUMBER.
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919528386635").replace(/\D/g, ""),
  // Phone number that reaches the Ray demo agent, international format without "+".
  // Empty = the Clinics page offers a WhatsApp-requested demo instead of "Call Ray now".
  rayDemoPhone: (process.env.NEXT_PUBLIC_RAY_DEMO_NUMBER ?? "").replace(/\D/g, ""),
  // Only accounts that exist. Instagram is the one live brand channel (checked 2026-12-03).
  // @taameer.ai, YouTube @taameer.ai, Facebook and LinkedIn company pages were never created.
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/taameerstudio/" },
  ],
  // instagram.com/zaidbuilds belongs to someone else, so it is not linked.
  founderSocials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/zaidbuilds" },
    { label: "X", href: "https://x.com/ZaidBuildsai" },
    { label: "YouTube", href: "https://www.youtube.com/@zaidbuilds" },
    { label: "GitHub", href: "https://github.com/ZaidBuilds" },
  ],
  founderUrl: "https://zaidbuilds.netlify.app",
  location: "Meerut, Uttar Pradesh, India",
  // Every "book" CTA goes to the contact page (calendar, WhatsApp, email in one place).
  bookHref: "/contact",
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/#pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

/** wa.me link with an optional prefilled message. Null when no number is set. */
export function whatsappLink(text = "Hi Taameer Studio, I'd like a free AI audit.") {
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

export type Currency = "INR" | "USD";

export function formatPrice(value: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
