import type { ProductId } from "./products";

export type Industry = {
  slug: string;
  name: string;
  tile: string;
  live: boolean;
  eyebrow?: string;
  seoTitle?: string;
  headline?: string;
  intro?: string;
  pains?: { quote: string; detail: string }[];
  calculator?: boolean;
  rayDemo?: boolean;
  packages?: { name: string; featured?: boolean; contents: string[]; setup: string; monthly: string }[];
  steps?: { title: string; body: string }[];
  segments?: string[];
  serviceIds?: ProductId[];
  caseId?: string;
  faqs?: { q: string; a: string }[];
  ctaLine?: string;
};

const offerPackages = [
  {
    name: "Lead Intake",
    contents: ["Scored inbound leads", "Pre-call brief attached to the booking", "Owner alert when a lead is ready"],
    setup: "$1,500–$2,500",
    monthly: "+ $400/mo care",
  },
  {
    name: "Client Onboarding",
    featured: true,
    contents: ["Workspace created when the deal is signed", "Access and asset requests", "Kickoff note filled from intake"],
    setup: "$1,500–$2,500",
    monthly: "+ $400/mo care",
  },
  {
    name: "Weekly Reporting",
    contents: ["Numbers pulled from your tools", "One report shape per client", "Alert if a source fails"],
    setup: "$1,500–$2,500",
    monthly: "+ $400/mo care",
  },
];

const sharedSteps = [
  { title: "15-minute audit", body: "We look at intake, onboarding, and reporting, and name the system to build first." },
  { title: "Fixed scope", body: "Price, timeline, and the tools involved are written down. 50% to start." },
  { title: "Build in 7–10 days", body: "The system is built on your accounts and tested with a real record." },
  { title: "Care if you want it", body: "$400/mo to monitor, fix, and adjust. Cancel any month." },
];

const sharedFaqs = [
  { q: "Who is this for?", a: "B2B agencies with 5–30 people. If the team is smaller or the work is not client delivery, we will say so on the audit." },
  { q: "Do we change tools?", a: "No. The system writes into the CRM, workspace, and reporting tools you already use." },
  { q: "What does it cost?", a: "A fixed build of $1,500–$2,500, 50% upfront. Ongoing care is $400/mo. Tool usage stays on your accounts." },
  { q: "How fast is it live?", a: "7–10 days after kickoff, once access and the brief are in." },
];

export const industries: Industry[] = [
  {
    slug: "recruiting",
    name: "Recruiting agencies",
    tile: "Candidate and client intake scored, then onboarded without a rebuilt folder.",
    live: true,
    eyebrow: "For recruiting agencies",
    seoTitle: "AI Ops for Recruiting Agencies",
    headline: "Stop qualifying every search by hand.",
    intro:
      "For 5–30 person recruiting agencies. Lead intake scores the search, onboarding opens the client workspace, and weekly reporting shows pipeline movement without a Friday rebuild.",
    pains: [
      { quote: "The brief is still in the email thread.", detail: "A new search starts, and the requirements are copied from a call note into three places." },
      { quote: "Kickoff waits on access.", detail: "The client signed. Someone still has to ask for the ATS login and the job list." },
      { quote: "The weekly update is a spreadsheet.", detail: "Pipeline numbers are pasted the night before the client call." },
      { quote: "Poor-fit searches take the first call.", detail: "Budget, role, and timeline were never checked before the calendar filled." },
    ],
    packages: offerPackages,
    steps: sharedSteps,
    segments: ["Retained search", "Contingent recruiting", "Contract staffing", "Boutique talent firms"],
    serviceIds: ["intake", "onboarding", "reporting"],
    caseId: "automations",
    ctaLine: "See which recruiting workflow to systemise first.",
    faqs: sharedFaqs,
  },
  {
    slug: "performance-marketing",
    name: "Performance marketing",
    tile: "New accounts onboarded, and weekly client numbers pulled without a deck rebuild.",
    live: true,
    eyebrow: "For performance marketing agencies",
    seoTitle: "AI Ops for Performance Marketing Agencies",
    headline: "The weekly client report should already be filled.",
    intro:
      "For 5–30 person performance marketing agencies. Intake qualifies the account, onboarding opens the workspace, and weekly reporting pulls the numbers your clients already ask for.",
    pains: [
      { quote: "Onboarding is a checklist in someone's head.", detail: "Pixels, ad accounts, and creative access are chased after the contract is signed." },
      { quote: "Friday is for screenshots.", detail: "Spend, CPA, and pipeline are copied into a deck for every retainer." },
      { quote: "A lead form is not a brief.", detail: "Sales calls start by asking budget and offer again." },
      { quote: "A broken export shows up in the client call.", detail: "Nobody saw the missing number until the meeting started." },
    ],
    packages: offerPackages,
    steps: sharedSteps,
    segments: ["Paid social", "Paid search", "Full-funnel retainers", "Creative plus media"],
    serviceIds: ["reporting", "onboarding", "intake"],
    caseId: "automations",
    ctaLine: "See which reporting or onboarding step to systemise first.",
    faqs: sharedFaqs,
  },
  {
    slug: "leadgen",
    name: "Leadgen agencies",
    tile: "Inbound demand scored before a setter call, then reported back to the client.",
    live: true,
    eyebrow: "For leadgen agencies",
    seoTitle: "AI Ops for Leadgen Agencies",
    headline: "Qualify the lead before it hits a setter.",
    intro:
      "For 5–30 person leadgen agencies. Intake scores inbound demand, onboarding opens the client workspace, and weekly reporting shows what was delivered without a manual tally.",
    pains: [
      { quote: "Setters call leads that were never scored.", detail: "Budget, geography, and intent sit in the form and nobody reads them before the dial." },
      { quote: "Client delivery is counted by hand.", detail: "Appointments and qualified leads are tallied from three sheets before the weekly note." },
      { quote: "A new client waits on the same setup.", detail: "Routing rules and the reporting sheet are rebuilt for every account." },
      { quote: "The owner finds the miss on Monday.", detail: "A source stopped sending, and the gap showed up in the client review." },
    ],
    packages: offerPackages,
    steps: sharedSteps,
    segments: ["Appointment setting", "Outbound plus inbound", "Pay-per-lead", "Niche B2B leadgen"],
    serviceIds: ["intake", "reporting", "onboarding"],
    caseId: "automations",
    ctaLine: "See which leadgen workflow to systemise first.",
    faqs: sharedFaqs,
  },
  {
    slug: "dev-studios",
    name: "Dev studios",
    tile: "Project intake, kickoff workspaces, and weekly client status without the rebuild.",
    live: true,
    eyebrow: "For dev studios",
    seoTitle: "AI Ops for Dev Studios",
    headline: "Kickoff should start from a workspace, not a blank repo note.",
    intro:
      "For 5–30 person dev studios. Intake qualifies the project, onboarding opens the workspace and access list, and weekly reporting sends status without a manual write-up.",
    pains: [
      { quote: "Discovery calls repeat the RFP.", detail: "Stack, timeline, and budget were in the form. The call starts by asking again." },
      { quote: "Kickoff is a folder and a hope.", detail: "Repo access, staging, and the first-week plan are assembled after the contract." },
      { quote: "Status is written from memory.", detail: "The weekly client note is reconstructed from tickets and chat." },
      { quote: "A stalled access request is invisible.", detail: "The project waits, and nobody owns the chase." },
    ],
    packages: offerPackages,
    steps: sharedSteps,
    segments: ["Product studios", "Retainer engineering", "Implementation partners", "Boutique software shops"],
    serviceIds: ["onboarding", "intake", "reporting"],
    caseId: "gyannova",
    ctaLine: "See which studio workflow to systemise first.",
    faqs: sharedFaqs,
  },
];

export const liveIndustries = industries.filter((i) => i.live);
