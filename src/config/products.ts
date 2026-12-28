// Production systems. `slug` is the URL under /services.
export const products = [
  {
    id: "intake",
    slug: "lead-intake",
    name: "Lead Intake & Pre-Call Qualification",
    what: "Lead intake",
    body: "Every inbound lead is captured, scored against your brief, and booked or declined before a person joins the call.",
  },
  {
    id: "onboarding",
    slug: "client-onboarding",
    name: "Client Onboarding & Workspace Automation",
    what: "Client onboarding",
    body: "A signed client gets the workspace, checklist, access requests, and kickoff notes without someone rebuilding the same folder.",
  },
  {
    id: "reporting",
    slug: "client-reporting",
    name: "Weekly Client Reporting & Ops Workflows",
    what: "Weekly reporting",
    body: "The numbers your clients ask for every week are pulled, checked, and sent on a schedule, with an alert if a run fails.",
  },
] as const;

export type Product = (typeof products)[number];
export type ProductId = Product["id"];

// Three pillars group every system: site menu, footer and services hub use this order.
export const pillars: { id: string; name: string; promise: string; productIds: readonly ProductId[] }[] = [
  {
    id: "intake",
    name: "Qualify the lead",
    promise: "Inbound interest is scored and booked before it sits in a shared inbox.",
    productIds: ["intake"],
  },
  {
    id: "onboard",
    name: "Open the client",
    promise: "Kickoff starts from a workspace that is already built, not a blank folder.",
    productIds: ["onboarding"],
  },
  {
    id: "report",
    name: "Report the week",
    promise: "Client reporting and the ops around it run on a schedule.",
    productIds: ["reporting"],
  },
];

/** Pillars with their products resolved, empty pillars removed. */
export function pillarsWithProducts() {
  return pillars
    .map((p) => ({ ...p, products: p.productIds.map((id) => products.find((x) => x.id === id)!).filter(Boolean) }))
    .filter((p) => p.products.length > 0);
}
