import type { ProductId } from "./products";

// Detail copy for each /services/[slug] page.
export type ServiceDetail = {
  eyebrow?: string;
  seoTitle?: string;
  headline: string;
  intro: string;
  timeline: string;
  bestFor: string[];
  pains: { today: string; fixed: string }[];
  includes: string[];
  mathExample?: {
    title: string;
    note: string;
    rows: { label: string; value: string }[];
  };
  caseId?: string;
  faqs: { q: string; a: string }[];
  setups: { name: string; time: string; body: string; points: string[] }[];
  steps: { title: string; body: string }[];
  pairsWith: ProductId[];
  tiers: { name: string; setup: string; monthly?: string; summary: string; featured?: boolean }[];
};

const offerTiers = [
  {
    name: "Fixed build",
    setup: "$1,500–$2,500",
    featured: true,
    summary: "One production system, shipped in 7–10 days. 50% upfront, 50% on delivery. Scope and price agreed in writing after the audit.",
  },
  {
    name: "Ongoing care",
    setup: "$400/mo",
    summary: "We monitor runs, fix breaks, and adjust the system as your tools change. Cancel any month. Usage costs stay on your accounts.",
  },
];

export const serviceDetails: Record<ProductId, ServiceDetail> = {
  intake: {
    eyebrow: "Lead Intake & Pre-Call Qualification",
    seoTitle: "Lead Intake & Pre-Call Qualification for B2B Agencies",
    headline: "Every lead scored before the first call.",
    intro:
      "Inbound forms, ads, and referrals land in one place. The system asks your qualification questions, scores the lead against the brief, and books a call only when the fit is real.",
    timeline: "7–10 days",
    bestFor: ["Recruiting agencies", "Performance marketing agencies", "Leadgen agencies", "Dev studios selling retainers"],
    pains: [
      { today: "Leads sit in a shared inbox until someone is free", fixed: "Each lead is captured and scored the moment it arrives" },
      { today: "Sales calls start with the same five questions", fixed: "The brief is filled before anyone joins the call" },
      { today: "Poor-fit leads take calendar time", fixed: "Only qualified leads get a booking link" },
      { today: "Source, budget, and timeline live in three tools", fixed: "One record, tagged, assigned, and logged" },
    ],
    includes: [
      "Map of your current intake: sources, questions, and who owns the reply",
      "Qualification form and scoring rules written from your brief",
      "Routing into the CRM or sheet your team already uses",
      "Calendar booking for qualified leads, with the answers attached",
      "Decline or nurture path for leads that do not fit",
      "Alert to the owner when a lead is ready for a call",
      "Handover notes and every login in your name",
    ],
    mathExample: {
      title: "Why intake is usually first",
      note: "Illustrative example, not a claim. Use your own lead volume and close rate.",
      rows: [
        { label: "Inbound leads in a week", value: "40" },
        { label: "Calls booked with no brief", value: "12" },
        { label: "Hours spent re-asking the same questions", value: "6 hours" },
        { label: "What those hours cost at $80", value: "$480 / week" },
      ],
    },
    setups: [
      {
        name: "Form to scored record",
        time: "7–10 days",
        body: "Leads from your site, ads, and referrals become one scored record with the answers your team needs.",
        points: ["One intake path", "Score against your brief", "Owner alert"],
      },
      {
        name: "Pre-call brief",
        time: "7–10 days",
        body: "Qualified leads book a slot. The call starts with budget, timeline, and fit already written down.",
        points: ["Booking only after the score", "Answers attached to the event", "No-show reminder"],
      },
      {
        name: "Source and owner routing",
        time: "7–10 days",
        body: "Each lead is tagged by source and assigned to the person who should take the call.",
        points: ["Source tags", "Owner rules", "Duplicate check"],
      },
    ],
    steps: [
      { title: "Lead arrives", body: "A form, ad, or referral hits the intake path." },
      { title: "Questions run", body: "The system asks the brief you approved." },
      { title: "Score decides", body: "Fit leads book. Others get the path you chose." },
      { title: "Team takes the call", body: "The owner sees the answers before the meeting." },
    ],
    pairsWith: ["onboarding", "reporting"],
    tiers: offerTiers,
    caseId: "automations",
    faqs: [
      { q: "Do we replace our CRM?", a: "No. Intake writes into the CRM or sheet you already use. We do not move you onto a new platform." },
      { q: "What if a lead needs a person?", a: "The system stops at the score. A person takes the call, the exception, and any answer outside the brief." },
      { q: "How long does the build take?", a: "7–10 days after kickoff, once access and the qualification brief are in." },
    ],
  },
  onboarding: {
    eyebrow: "Client Onboarding & Workspace Automation",
    seoTitle: "Client Onboarding & Workspace Automation for B2B Agencies",
    headline: "A signed client should not restart the same setup.",
    intro:
      "When a deal closes, the workspace, checklist, access requests, and kickoff notes are created from the record you already have. Your team starts the work instead of rebuilding folders.",
    timeline: "7–10 days",
    bestFor: ["Recruiting agencies", "Performance marketing agencies", "Leadgen agencies", "Dev studios with repeat kickoffs"],
    pains: [
      { today: "Every new client starts with a blank folder and a long chat", fixed: "The workspace and checklist are created from the signed record" },
      { today: "Access requests wait on someone remembering", fixed: "The right people get the request the day the client signs" },
      { today: "Kickoff notes are copied from the last client", fixed: "Notes are filled from the intake answers and the contract" },
      { today: "Nobody can see which onboarding step is stuck", fixed: "Each step is logged, with an alert if it stalls" },
    ],
    includes: [
      "Map of your current kickoff: folders, tools, access, and owners",
      "Workspace template created when a client is marked signed",
      "Checklist with owners and due dates",
      "Access and asset requests sent to the client",
      "Kickoff notes filled from intake and the agreement",
      "Status the account lead can see without asking",
      "Handover notes and every login in your name",
    ],
    setups: [
      {
        name: "Workspace on signature",
        time: "7–10 days",
        body: "A closed deal creates the client workspace, folder structure, and internal channel from your template.",
        points: ["Your naming rules", "Template per service line", "Owner assigned"],
      },
      {
        name: "Access and asset chase",
        time: "7–10 days",
        body: "The client gets the access list and asset request. Reminders go out until the items land.",
        points: ["Request on day one", "Reminder schedule", "Stuck-step alert"],
      },
      {
        name: "Kickoff pack",
        time: "7–10 days",
        body: "The account lead opens a kickoff note already filled with scope, contacts, and the first-week plan.",
        points: ["Pulled from intake", "First-week checklist", "Internal handoff"],
      },
    ],
    steps: [
      { title: "Deal marked signed", body: "The CRM status is the trigger." },
      { title: "Workspace opens", body: "Folders, checklist, and owners are created." },
      { title: "Client is asked", body: "Access and assets go out with a reminder path." },
      { title: "Kickoff starts", body: "The account lead works from a filled note, not a blank page." },
    ],
    pairsWith: ["intake", "reporting"],
    tiers: offerTiers,
    caseId: "gyannova",
    faqs: [
      { q: "Does this work with Notion, Drive, or ClickUp?", a: "Yes, if that is where your team already works. We build on the tools you name in the audit." },
      { q: "What stays manual?", a: "Judgment stays with your team: scope calls, creative direction, and anything the checklist cannot decide." },
      { q: "Who owns the workspace template?", a: "You do. The template, workflows, and accounts are in your name at handover." },
    ],
  },
  reporting: {
    eyebrow: "Weekly Client Reporting & Ops Workflows",
    seoTitle: "Weekly Client Reporting & Ops Workflows for B2B Agencies",
    headline: "The weekly report should not be a Friday job.",
    intro:
      "The numbers each client expects are pulled from the tools you already use, checked, and sent on a schedule. If a source fails, the owner is told before the client asks.",
    timeline: "7–10 days",
    bestFor: ["Recruiting agencies", "Performance marketing agencies", "Leadgen agencies", "Dev studios with retainer clients"],
    pains: [
      { today: "Someone copies numbers into a deck every week", fixed: "The report is assembled from the source tools on a schedule" },
      { today: "A missing export is found when the client asks", fixed: "A failed pull alerts the owner the same day" },
      { today: "Each account lead reports in a different format", fixed: "One report shape, filled per client" },
      { today: "Ops follow-ups live in someone's head", fixed: "The workflow logs the run and the next action" },
    ],
    includes: [
      "Map of the weekly report: sources, metrics, and who sends it",
      "Pull from the ad, CRM, or delivery tools you already use",
      "One report template per client type",
      "Scheduled send to the account lead, or to the client if you choose",
      "Check that required numbers are present before send",
      "Alert when a source fails or a number is missing",
      "Handover notes and every login in your name",
    ],
    mathExample: {
      title: "What a manual Friday costs",
      note: "Illustrative example, not a claim. Use your own client count and hours.",
      rows: [
        { label: "Retainer clients", value: "12" },
        { label: "Hours per report", value: "1.5 hours" },
        { label: "Hours each week", value: "18 hours" },
        { label: "Cost at $80 an hour", value: "$1,440 / week" },
      ],
    },
    setups: [
      {
        name: "Weekly pull",
        time: "7–10 days",
        body: "The metrics you already report are pulled from source tools into one working sheet.",
        points: ["Named sources", "Per-client rows", "Missing-number check"],
      },
      {
        name: "Report send",
        time: "7–10 days",
        body: "The account lead gets a filled report on the day you choose, ready to review or forward.",
        points: ["Your template", "Review before client send", "Send log"],
      },
      {
        name: "Ops alerts",
        time: "7–10 days",
        body: "If a pull fails or a client number drops past a line you set, the owner is told.",
        points: ["Failure alert", "Threshold you set", "Run history"],
      },
    ],
    steps: [
      { title: "Week closes", body: "The schedule starts the pull." },
      { title: "Sources are read", body: "Numbers land in the working sheet." },
      { title: "Report is filled", body: "The template is checked before anyone sends it." },
      { title: "Owner is told", body: "A clean report, or an alert if a source failed." },
    ],
    pairsWith: ["intake", "onboarding"],
    tiers: offerTiers,
    caseId: "automations",
    faqs: [
      { q: "Do you send the report straight to our clients?", a: "Only if you want that. Most agencies review the filled report first, then send it themselves." },
      { q: "What if a tool has no clean export?", a: "We say so in the audit. We do not promise a pull the source cannot support." },
      { q: "What does care cover?", a: "$400/mo covers monitoring, fixes, and small changes when a source or template changes. Cancel any month." },
    ],
  },
};
