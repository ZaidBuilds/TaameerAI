export type Article = {
  slug: string;
  issue: string;
  tag: string;
  title: string;
  summary: string;
  readTime: string;
  published: string;
  serviceSlug: string;
  mathNote?: string;
  sections: {
    heading: string;
    body: string[];
  }[];
};

export const articles: Article[] = [
  {
    slug: "missed-clinic-calls",
    issue: "Leak Report 01",
    tag: "Clinics · Voice AI",
    title: "6 missed calls a day at a clinic: where the leak actually is",
    summary:
      "Most clinics do not have a marketing problem. They have a phone-answering gap during lunch, rush hours and after closing.",
    readTime: "3 min read",
    published: "2026-11-26",
    serviceSlug: "ai-voice-agents",
    mathNote: "Example math below is illustrative. Plug in your clinic's own daily calls and consultation fee.",
    sections: [
      {
        heading: "Where the leak happens",
        body: [
          "Consider a typical clinic receiving 18 phone calls a day. Even with an attentive front desk, calls arrive while staff are handling walk-in patients, away at lunch, or after clinic hours.",
          "If 6 calls go unanswered and 3 of those callers were new patients looking for an appointment, most do not call back. They dial the next clinic on Google Maps.",
        ],
      },
      {
        heading: "Example math",
        body: [
          "At an illustrative first-visit value of ₹1,500, 3 lost new patients a day equals ₹4,500 per day. Across 26 working days in a month, that is ₹1,17,000 in missed first visits alone — before any follow-up treatments.",
          "The leak is on the phone line, not in your ad spend.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "Forward unanswered and after-hours calls from your existing clinic number to an AI voice receptionist. It answers in Hindi or English, checks your Google Calendar, books the open slot and sends a WhatsApp confirmation to the patient immediately.",
        ],
      },
    ],
  },
  {
    slug: "late-whatsapp-replies",
    issue: "Leak Report 02",
    tag: "WhatsApp · Lead speed",
    title: "Reply 3 hours later and the customer already booked elsewhere",
    summary:
      "Paid leads rarely fail because of your ad creative. They go cold in the hours between a night-time message and next-morning reply.",
    readTime: "3 min read",
    published: "2026-11-26",
    serviceSlug: "whatsapp-chat-agents",
    sections: [
      {
        heading: "Where the leak happens",
        body: [
          "A prospect sees your ad at 9 PM and sends a WhatsApp message: 'What is the price?' Your team opens WhatsApp at 12 PM the next day and replies.",
          "In those 15 hours, the buyer did not sit waiting. They messaged three other providers and booked with whichever business replied clearly first.",
        ],
      },
      {
        heading: "Why manual replies fall behind",
        body: [
          "Most inquiries happen outside 9-to-6 desk hours. Expecting a receptionist or founder to answer WhatsApp in under a minute at 10 PM is unrealistic.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "A WhatsApp Business agent connected to your approved pricing and calendar replies in seconds, answers standard questions, qualifies the buyer and books the slot — handing warm conversations to your team with full context.",
        ],
      },
    ],
  },
  {
    slug: "appointment-no-shows",
    issue: "Leak Report 05",
    tag: "Reminders · Workflow",
    title: "10 appointments booked, 3 empty slots: stopping patient no-shows",
    summary:
      "Most patients who miss an appointment did not cancel on purpose. Nobody reminded them until the slot was already wasted.",
    readTime: "2 min read",
    published: "2026-11-26",
    serviceSlug: "workflow-automation",
    mathNote: "Example math below is illustrative. Adjust slot value to match your clinic or practice.",
    sections: [
      {
        heading: "Where the leak happens",
        body: [
          "Ten patients book for tomorrow. Three do not show up. The slot sits empty while the doctor or specialist waits, and another patient who wanted that hour was turned away earlier.",
        ],
      },
      {
        heading: "Example math",
        body: [
          "At an illustrative ₹800 consultation fee, 3 missed slots equals ₹2,400 lost in a single day — without any fault in clinical quality or demand.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "An automated n8n + WhatsApp reminder flow sends one confirmation 24 hours before the visit and a second nudge 1 hour prior, with a simple reschedule option. Once connected to your calendar, no staff member has to chase patients manually.",
        ],
      },
    ],
  },
  {
    slug: "repeat-front-desk-questions",
    issue: "Leak Report 06",
    tag: "Custom Agents · Ops",
    title: "The same 20 questions every day for 2 hours: freeing your staff",
    summary:
      "Timings, fees, parking, Sunday hours and syllabus PDFs eat hours of skilled staff time every week. A document-grounded agent handles them with sources.",
    readTime: "3 min read",
    published: "2026-11-26",
    serviceSlug: "custom-ai-agents",
    mathNote: "Example time math below is illustrative based on repetitive front-desk inquiries.",
    sections: [
      {
        heading: "Where the leak happens",
        body: [
          "'What are your timings?' 'How much is the fee?' 'Is parking available?' 'Are you open on Sunday?' Staff type the same 20 replies 50 times a day.",
          "Two hours a day across a 25-day month adds up to 50 hours of repetitive typing — time pulled away from patients, students or paying customers.",
        ],
      },
      {
        heading: "Why generic chatbots fail",
        body: [
          "Rule-based menus frustrate users, while ungrounded AI models guess answers. Buyers and students need accurate replies pulled strictly from your own documents.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "A custom RAG agent indexed on your approved PDFs, fee sheets and notices answers routine questions instantly with the source shown, and escalates anything outside the documents straight to a person.",
        ],
      },
    ],
  },
];
