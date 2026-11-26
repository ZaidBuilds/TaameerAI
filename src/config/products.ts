// Services named as products: platform feel, easy to reference on calls.
// `slug` is the URL under /services.
export const products = [
  {
    id: "web",
    slug: "websites",
    name: "Taameer Web",
    what: "Websites and landing pages",
    body: "Fast websites and landing pages built to turn visitors into calls, WhatsApp chats and bookings.",
  },
  {
    id: "voice",
    slug: "ai-voice-agents",
    name: "Taameer Voice",
    what: "AI voice agents",
    body: "Agents that answer calls, qualify leads, book appointments and make follow-up calls, in Hindi or English.",
    for: "Clinics, real estate, service businesses",
  },
  {
    id: "chat",
    slug: "whatsapp-chat-agents",
    name: "Taameer Chat",
    what: "WhatsApp and chat agents",
    body: "Reply, book and sell on WhatsApp, Instagram and your website, day and night.",
  },
  {
    id: "flow",
    slug: "workflow-automation",
    name: "Taameer Flow",
    what: "Workflow automation",
    body: "n8n pipelines that connect your CRM, sheets, email and payments. No more copy-paste.",
  },
  {
    id: "agents",
    slug: "custom-ai-agents",
    name: "Taameer Agents",
    what: "Custom AI agents",
    body: "Agents trained on your documents and tools for support, sales and internal ops.",
  },
  {
    id: "apps",
    slug: "ai-web-apps",
    name: "Taameer Apps",
    what: "AI-powered web apps",
    body: "Full products with AI inside, like a live LMS with payments and classes.",
  },
] as const;

export type Product = (typeof products)[number];
export type ProductId = Product["id"];

// Three pillars group every service: site menu, footer and services hub use this order.
// Empty pillars are hidden.
export const pillars: { id: string; name: string; promise: string; productIds: readonly ProductId[] }[] = [
  {
    id: "get",
    name: "Get customers",
    promise: "Be found, look credible and turn visitors into enquiries.",
    productIds: ["web"],
  },
  {
    id: "answer",
    name: "Answer customers",
    promise: "Every call and chat answered in seconds, day and night.",
    productIds: ["voice", "chat"],
  },
  {
    id: "run",
    name: "Run the business",
    promise: "Busywork moves by itself, between the tools you already use.",
    productIds: ["flow", "agents", "apps"],
  },
];

/** Pillars with their products resolved, empty pillars removed. */
export function pillarsWithProducts() {
  return pillars
    .map((p) => ({ ...p, products: p.productIds.map((id) => products.find((x) => x.id === id)!).filter(Boolean) }))
    .filter((p) => p.products.length > 0);
}
