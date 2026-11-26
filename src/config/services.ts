import type { ProductId } from "./products";

// Detail copy for each /services/[slug] page.
// Timelines are typical ranges. The fixed quote after the audit is the commitment.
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
  caseId?: string; // links to /work/[id]
  faqs: { q: string; a: string }[];
  /** "What we set up": 3 sub-offers, each with its own typical timeline. */
  setups: { name: string; time: string; body: string; points: string[] }[];
  /** "How it works": 4 short steps from first touch to result. */
  steps: { title: string; body: string }[];
  /** Services shown in "Pairs well with". */
  pairsWith: ProductId[];
  /** Basic / Standard / Premium bundles. Mark one featured. */
  tiers: { name: string; setup: string; monthly?: string; summary: string; featured?: boolean }[];
};

export const serviceDetails: Record<ProductId, ServiceDetail> = {
  web: {
    eyebrow: "Taameer Web",
    seoTitle: "Taameer Web: Website & Landing Page Development in India",
    headline: "A website that brings you calls, chats and bookings.",
    intro:
      "Custom websites and landing pages built around one job: turning visitors into enquiries. Fast on any phone, clear about what you do, and wired to WhatsApp, calls and booking from day one.",
    timeline: "7 to 21 working days, depending on pages",
    bestFor: ["Clinics and doctors", "Coaching institutes", "Local service businesses", "Businesses running Google or Meta ads"],
    pains: [
      { today: "No website, or one that looks years old", fixed: "A clean, current site that earns trust in seconds" },
      { today: "Slow to open on phones, so visitors leave", fixed: "Fast on 4G phones, checked with Lighthouse before launch" },
      { today: "People read and leave without contacting you", fixed: "WhatsApp, call and booking buttons on every page" },
      { today: "Hard to find on Google and in AI answers", fixed: "Search-ready titles, schema, sitemap and Google Business Profile links" },
      { today: "Every small change waits weeks for a developer", fixed: "Changes handled within a working day on the care plan" },
    ],
    includes: [
      "Page plan and copy written around what your customers ask",
      "Custom design, not an off-the-shelf theme",
      "Next.js build, fast on 4G phones",
      "WhatsApp, click-to-call and booking on every page",
      "Landing pages for ads: one page, one offer, one action",
      "SEO basics: titles, schema, sitemap, Google Business Profile link",
      "Analytics that show which page brings enquiries",
      "Domain, hosting and every login in your name",
    ],
    setups: [
      {
        name: "Business website",
        time: "10–21 working days",
        body: "A full site for a clinic, institute or service business: who you are, what you do, what it costs and how to reach you.",
        points: ["5 to 10 pages, written with you", "Services, fees, team and reviews", "Contact, map and opening hours"],
      },
      {
        name: "Ad landing page",
        time: "5–7 working days",
        body: "One page for one offer, built for Google or Meta ad traffic. Every section pushes toward the call, chat or booking.",
        points: ["One offer, one action", "Click-to-WhatsApp and call buttons", "Lead tracking per ad"],
      },
      {
        name: "Redesign and speed fix",
        time: "7–14 working days",
        body: "Your current site, rebuilt to load fast, look current and make the next step obvious.",
        points: ["Speed and mobile audit first", "Clearer pages and menu", "Old links redirected, nothing lost"],
      },
    ],
    steps: [
      { title: "Audit", body: "We review your current site or competitors and list what costs you enquiries." },
      { title: "Page plan", body: "Pages, sections and copy agreed in writing before design starts." },
      { title: "Build", body: "Design and code on a preview link you can open on your phone." },
      { title: "Launch", body: "Domain, analytics and Google listing connected. Every login handed to you." },
    ],
    pairsWith: ["chat", "voice"],
    tiers: [
      { name: "Basic", setup: "₹14,999", summary: "1–3 page landing site. WhatsApp, call and form buttons, mobile-ready, basic SEO." },
      { name: "Standard", setup: "₹39,999", featured: true, summary: "5–8 page business site with copy written for you, booking, SEO and schema." },
      { name: "Premium", setup: "₹79,999+", summary: "Custom lead-gen site: many pages, animations and A/B landing pages for ads." },
    ],
    caseId: "icantake",
    faqs: [
      { q: "How much does a website cost?", a: "Builds start from ₹19,999 for a focused business site. Larger sites and landing-page sets get a fixed written quote after the free audit." },
      { q: "Do I own the website?", a: "Yes. Code, domain, hosting and every account are in your name at launch." },
      { q: "Can I add AI to it later?", a: "Yes. Every site is built so a WhatsApp agent, a voice agent or booking automation can plug in when you are ready." },
      { q: "Can I update it myself?", a: "Small text and photo changes are handled on the care plan, usually within a working day. If you prefer to edit yourself, we can add a simple editor." },
      { q: "Will it rank on Google?", a: "It launches search-ready: fast, with proper titles, schema and a sitemap. Rankings take time and depend on your content and reviews, so we never promise a position." },
    ],
  },
  voice: {
    eyebrow: "Taameer Voice for clinics",
    seoTitle: "Taameer Voice for Clinics: 24/7 AI Receptionist",
    headline: "Every clinic call answered. Even at 11 at night.",
    intro:
      "An AI receptionist on your existing clinic number in Hindi and English. It answers missed, lunch-hour and after-hours calls, books the slot into your calendar and sends the confirmation on WhatsApp.",
    timeline: "7 to 14 working days",
    bestFor: ["Dental clinics", "Eye clinics", "Diagnostic labs", "Real estate and appointment businesses"],
    pains: [
      { today: "Calls missed at lunch, after hours and during rush", fixed: "Every call answered, 24 hours a day" },
      { today: "Callers who get no answer dial the next clinic", fixed: "The caller books a slot before they hang up" },
      { today: "Front desk repeats timings and fees all day", fixed: "Staff handle patients in front of them" },
      { today: "No record of who called and why", fixed: "Every call logged with transcript and summary" },
    ],
    includes: [
      "Voice agent in Hindi and English, forwarded from your existing number",
      "Trained on your doctors, timings, consultation fees and clinic FAQs",
      "Real-time slot check and booking into Google Calendar or your HMS",
      "Automatic WhatsApp appointment confirmation to the patient",
      "Warm handover or instant WhatsApp alert for complex patient queries",
      "Call log and summary delivered after every call",
    ],
    mathExample: {
      title: "Why clinics start here (example math)",
      note: "Illustrative example, not a claim. Plug in your clinic's own call volume and visit fee.",
      rows: [
        { label: "Calls arriving per day", value: "18 calls" },
        { label: "Missed during lunch, rush, or after hours", value: "6 calls" },
        { label: "New patients among those missed calls", value: "3 patients/day" },
        { label: "Average first-visit value × 26 clinic days", value: "₹1,500 × 3 × 26 = ₹1,17,000/mo" },
      ],
    },
    setups: [
      {
        name: "After-hours and overflow answering",
        time: "7–10 working days",
        body: "The agent picks up only when your desk is busy, at lunch or after closing. Your staff stay first in line.",
        points: ["Forwarding rules you choose", "Hindi and English", "Call summary on WhatsApp"],
      },
      {
        name: "Appointment booking by phone",
        time: "10–14 working days",
        body: "The caller asks for a slot, the agent checks your calendar, books it and confirms on WhatsApp.",
        points: ["Real-time slot check", "Google Calendar or your HMS", "WhatsApp confirmation and reminder"],
      },
      {
        name: "Follow-up and reminder calls",
        time: "5–7 working days",
        body: "Short outbound calls to people who already booked or asked you to call: reminders, reschedules, feedback.",
        points: ["Only to opted-in contacts", "Reschedule inside the call", "Follows TRAI calling rules"],
      },
    ],
    steps: [
      { title: "Patient calls", body: "Your existing number rings. If no one picks up, the agent answers." },
      { title: "Agent listens", body: "It answers timings and fees, or asks what the caller needs." },
      { title: "Slot booked", body: "It checks your calendar and books a free slot." },
      { title: "WhatsApp confirm", body: "The patient gets a confirmation. You get a call summary." },
    ],
    pairsWith: ["chat", "flow"],
    tiers: [
      { name: "Basic", setup: "₹24,999", monthly: "₹4,999/mo", summary: "After-hours and overflow answering, with a call summary after each call." },
      { name: "Standard", setup: "₹44,999", monthly: "₹6,999/mo", featured: true, summary: "Adds calendar booking, WhatsApp confirmation and a weekly report." },
      { name: "Premium", setup: "₹89,999", monthly: "₹14,999/mo", summary: "Adds outbound follow-up calls, multi-location and CRM sync." },
    ],
    caseId: "ray",
    faqs: [
      { q: "Do I need a new phone number?", a: "No. Calls forward to the agent when your desk is busy, on another call, or closed. You choose the schedule." },
      { q: "Will it sound robotic to patients?", a: "It uses a natural voice with short replies in Hindi or English. You listen to test calls and approve the voice before go-live." },
      { q: "What does a call cost to run?", a: "Call minutes and AI usage are billed at cost with zero markup. You see the exact running cost before you sign." },
      { q: "What if a patient has a medical emergency?", a: "The agent never gives medical advice. Emergency or complex clinical questions are flagged and forwarded immediately." },
    ],
  },
  chat: {
    headline: "A reply in seconds, not the next morning.",
    intro:
      "An agent on your WhatsApp Business number and website. It answers questions, shares prices, qualifies the lead and books the appointment, then hands real buyers to your team.",
    timeline: "7 to 12 working days",
    bestFor: ["Clinics and wellness", "Coaching and education", "Local retail", "Businesses running Meta ads"],
    pains: [
      { today: "Night messages answered hours later", fixed: "Every message answered in seconds" },
      { today: "Ad leads go cold before anyone replies", fixed: "Leads qualified and booked in the chat" },
      { today: "Staff type the same answers all day", fixed: "Your team steps in only for ready buyers" },
      { today: "Follow-ups depend on someone remembering", fixed: "Follow-ups and reminders go out on their own" },
    ],
    includes: [
      "Setup on the official WhatsApp Business Platform",
      "Website chat with the same knowledge",
      "Answers only from your approved information",
      "Lead questions and booking inside the chat",
      "Handover to your team with the full conversation",
      "Reminder and follow-up templates approved by Meta",
    ],
    caseId: "gyannova",
    faqs: [
      { q: "Can it message people who never contacted us?", a: "No. WhatsApp rules need opt-in for marketing messages. The agent replies, follows up and reminds people who reached you first." },
      { q: "What does WhatsApp charge?", a: "Meta charges per conversation type. We list it separately and bill it at cost." },
      { q: "What if it does not know an answer?", a: "It says so and hands the chat to your team. It does not make things up." },
    ],
    setups: [
      {
        name: "WhatsApp AI agent",
        time: "7–12 working days",
        body: "An agent on your WhatsApp Business number that answers, shares prices, qualifies and books.",
        points: ["Official WhatsApp Business Platform", "Trained on your services and FAQs", "Booking inside the chat"],
      },
      {
        name: "Website chat agent",
        time: "5–10 working days",
        body: "The same knowledge on your website, styled to match it, moving serious visitors to WhatsApp or a booking.",
        points: ["Answers only from your pages", "Captures name and phone", "Lead alert to your team"],
      },
      {
        name: "Follow-ups and reminders",
        time: "3–6 working days",
        body: "Automatic messages for leads who did not book, appointments coming up and reviews after a visit.",
        points: ["Meta-approved templates", "Reminder before every appointment", "Opt-out handled"],
      },
    ],
    steps: [
      { title: "Customer messages", body: "On WhatsApp, Instagram or your website, any time of day." },
      { title: "Agent replies", body: "In seconds, using only the answers you approved." },
      { title: "Lead qualified", body: "It asks the right questions and books the slot or call." },
      { title: "Team takes over", body: "Ready buyers reach your team with the full chat attached." },
    ],
    pairsWith: ["voice", "flow"],
    tiers: [
      { name: "Basic", setup: "₹19,999", monthly: "₹2,999/mo", summary: "FAQ and lead capture on your website or WhatsApp." },
      { name: "Standard", setup: "₹39,999", monthly: "₹4,999/mo", featured: true, summary: "Adds booking, lead qualification and automatic follow-ups." },
      { name: "Premium", setup: "₹69,999", monthly: "₹7,999/mo", summary: "Website plus WhatsApp, CRM sync and reminder campaigns." },
    ],
  },
  flow: {
    headline: "Stop copying data between five tools.",
    intro:
      "n8n workflows that move leads, orders, invoices and updates between your forms, sheets, CRM, email and payments. Nobody touches them.",
    timeline: "3 to 10 working days",
    bestFor: ["Teams living in Google Sheets", "Agencies and consultancies", "Businesses with leads from many sources", "Anyone sending the same report every day"],
    pains: [
      { today: "Leads from forms, ads and WhatsApp in different places", fixed: "Every lead in one sheet or CRM, in seconds" },
      { today: "Someone copies data by hand every day", fixed: "The workflow moves it, with a log of every run" },
      { today: "Payment and invoice reminders get forgotten", fixed: "Reminders go out on schedule" },
      { today: "Nobody knows when something breaks", fixed: "Error alerts on WhatsApp or email" },
    ],
    includes: [
      "Map of your current process before we build",
      "n8n workflows on your account or ours",
      "Connections to your existing tools, no forced platform",
      "Error alerts and retries",
      "Daily or weekly summary if you want one",
      "Handover video and written SOP",
    ],
    faqs: [
      { q: "Do I need to pay for n8n?", a: "Not always. It can run self-hosted at low cost. We recommend the cheapest setup that is reliable for your volume." },
      { q: "Who owns the workflows?", a: "You do. Every workflow is exported and documented at handover." },
    ],
    setups: [
      {
        name: "Lead capture and routing",
        time: "3–6 working days",
        body: "Leads from forms, ads, WhatsApp and calls land in one sheet or CRM, tagged and assigned in seconds.",
        points: ["Every source in one place", "Instant alert to the right person", "Duplicates merged"],
      },
      {
        name: "Payments, invoices and reminders",
        time: "4–8 working days",
        body: "Razorpay or bank payments matched to customers, invoices sent and reminders scheduled.",
        points: ["Payment links and receipts", "Due-date reminders", "Daily collections summary"],
      },
      {
        name: "Reports and daily summaries",
        time: "3–5 working days",
        body: "The numbers you check every morning, sent to WhatsApp or email without anyone compiling them.",
        points: ["Pulled from your own tools", "Daily or weekly schedule", "Alert when a number drops"],
      },
    ],
    steps: [
      { title: "Something happens", body: "A form is filled, a payment lands or a row is added." },
      { title: "Workflow runs", body: "n8n picks it up and moves the data where it belongs." },
      { title: "People are told", body: "The right person gets a WhatsApp or email alert." },
      { title: "Everything logged", body: "Every run is logged, with an alert if anything fails." },
    ],
    pairsWith: ["chat", "agents"],
    tiers: [
      { name: "Basic", setup: "₹14,999", monthly: "₹1,999/mo", summary: "One workflow: lead capture or routing between two tools." },
      { name: "Standard", setup: "₹34,999", monthly: "₹3,999/mo", featured: true, summary: "3–4 workflows: payments, reminders and daily reports." },
      { name: "Premium", setup: "₹69,999", monthly: "₹6,999/mo", summary: "Full ops suite across many tools, with error monitoring." },
    ],
  },
  agents: {
    headline: "An agent that knows your documents.",
    intro:
      "A custom AI agent trained on your files, policies and tools. It answers with sources for support, sales or internal teams, and hands hard cases to a person.",
    timeline: "10 to 21 working days",
    bestFor: ["Universities and institutes", "Support teams with long FAQs", "Sales teams with large catalogues", "Internal knowledge bases"],
    pains: [
      { today: "Answers buried in long PDFs and notices", fixed: "Answers in seconds, with the source shown" },
      { today: "New staff ask seniors the same questions", fixed: "One agent answers from the approved documents" },
      { today: "Support queue full of repeat questions", fixed: "Repeat questions handled, hard ones escalated" },
    ],
    includes: [
      "Document intake: PDFs, docs, sheets and web pages",
      "Retrieval setup so answers come from your content only",
      "Source shown with every answer",
      "Escalation to a person with the full context",
      "Option to run on a local model for private data",
      "Test set of real questions, checked before launch",
    ],
    setups: [
      {
        name: "Customer support agent",
        time: "10–14 working days",
        body: "Answers customer questions from your policies, FAQs and product documents, and hands hard cases to a person.",
        points: ["Answers with the source shown", "WhatsApp, website or email", "Escalation with full context"],
      },
      {
        name: "Internal knowledge assistant",
        time: "10–21 working days",
        body: "Your team asks in plain language and gets answers from SOPs, circulars and past documents.",
        points: ["PDFs, docs, sheets, web pages", "Access by role", "Option to run on a local model"],
      },
      {
        name: "Sales and catalogue assistant",
        time: "10–14 working days",
        body: "Finds the right product, price or plan from a large catalogue and drafts the reply for your sales team.",
        points: ["Searches your full catalogue", "Drafts quotes and replies", "Your team approves before sending"],
      },
    ],
    steps: [
      { title: "Documents in", body: "We collect and clean the files the agent should know." },
      { title: "Question asked", body: "A customer or teammate asks in plain language." },
      { title: "Answer with source", body: "The agent answers only from your documents and shows where." },
      { title: "Person when needed", body: "Unclear or sensitive questions go to a person with context." },
    ],
    pairsWith: ["chat", "flow"],
    tiers: [
      { name: "Basic", setup: "₹29,999", monthly: "₹3,999/mo", summary: "Support or FAQ agent trained on one source, with sources shown." },
      { name: "Standard", setup: "₹59,999", monthly: "₹6,999/mo", featured: true, summary: "Multi-source knowledge agent with escalation to a person." },
      { name: "Premium", setup: "₹1,19,999", monthly: "₹11,999/mo", summary: "Private, local-model agent for multiple teams and sensitive data." },
    ],
    caseId: "subharti",
    faqs: [
      { q: "Will it make things up?", a: "It answers only from your documents and shows the source. When the answer is not there, it says so." },
      { q: "Can the data stay private?", a: "Yes. For sensitive data the agent can run on a local model, so documents never leave your server." },
    ],
  },
  apps: {
    headline: "A full product, with AI built in.",
    intro:
      "Web apps and platforms built end to end: payments, logins, dashboards, WhatsApp updates and AI where it saves real work. Live examples are on this site.",
    timeline: "3 to 8 weeks, depending on scope",
    bestFor: ["Education and coaching businesses", "Marketplaces", "Founders replacing spreadsheets with a product", "Associations and member platforms"],
    pains: [
      { today: "Work spread across Zoom links, bank transfers and chats", fixed: "One platform where it all happens" },
      { today: "Payments chased one by one", fixed: "Razorpay checkout with automatic receipts" },
      { today: "Updates sent by hand", fixed: "WhatsApp and email updates sent by the system" },
    ],
    includes: [
      "Scope and page plan agreed in writing",
      "Next.js build, fast on 4G phones",
      "Payments with Razorpay, UPI and cards",
      "Admin dashboard for your team",
      "WhatsApp notifications",
      "Hosting setup, handover and every login in your name",
    ],
    caseId: "gyannova",
    faqs: [
      { q: "Who owns the code?", a: "You do. Code, domain and every account are handed over at launch." },
      { q: "Do you maintain it after launch?", a: "Yes, on the optional care plan. Monitoring, fixes and small changes each month." },
    ],
    setups: [
      {
        name: "Learning and coaching platforms",
        time: "4–8 weeks",
        body: "Courses, live classes, payments and student updates in one place, like the Gyannova platform.",
        points: ["Zoom class creation", "Razorpay checkout and receipts", "WhatsApp class reminders"],
      },
      {
        name: "Marketplaces and booking platforms",
        time: "4–8 weeks",
        body: "Two-sided platforms where one side lists and the other books, like ICanTake for colleges and experts.",
        points: ["Profiles and verification", "Search and matching", "Bookings and payouts"],
      },
      {
        name: "Internal tools and dashboards",
        time: "3–5 weeks",
        body: "Replace the spreadsheet your business really runs on with a proper tool your team logs into.",
        points: ["Roles and logins", "Dashboards and exports", "AI where it saves real work"],
      },
    ],
    steps: [
      { title: "Scope", body: "Screens, roles and rules agreed in writing before code." },
      { title: "Build in slices", body: "A working preview every week, on your phone." },
      { title: "Launch", body: "Payments, hosting and domain live, every account in your name." },
      { title: "Run and improve", body: "Monitoring and small changes each month on the care plan." },
    ],
    pairsWith: ["web", "flow"],
    tiers: [
      { name: "Basic", setup: "₹79,999", summary: "MVP or internal tool: logins, a dashboard and the core workflow." },
      { name: "Standard", setup: "₹1,99,999", featured: true, summary: "Full platform: payments, dashboards and WhatsApp updates." },
      { name: "Premium", setup: "₹3,99,999+", summary: "End-to-end product like a live LMS or two-sided marketplace." },
    ],
  },
};
