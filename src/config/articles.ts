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
    slug: "unqualified-first-calls",
    issue: "Ops Note 01",
    tag: "Intake · Qualification",
    title: "The first call is where agency time disappears",
    summary:
      "Most 5–30 person agencies do not have a lead problem. They have a qualification gap between the form and the calendar.",
    readTime: "3 min read",
    published: "2026-12-20",
    serviceSlug: "lead-intake",
    mathNote: "Example math below is illustrative. Plug in your own lead volume and hourly cost.",
    sections: [
      {
        heading: "Where the time goes",
        body: [
          "A form arrives with budget, timeline, and the actual ask. The first call still starts by asking those three things again.",
          "If 12 calls a week begin without a brief, and each call spends 20 minutes on questions the form already answered, that is 4 hours before any real sales work.",
        ],
      },
      {
        heading: "Example math",
        body: [
          "At an illustrative $80 an hour, 4 hours is $320 a week. Across a month, that is time taken from delivery, not from a lack of demand.",
          "The leak is the gap between intake and the calendar, not the ad account.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "Lead intake scores the form against the brief you approve. Qualified leads book with the answers attached. Poor-fit leads take the path you chose, and a person still owns the call.",
        ],
      },
    ],
  },
  {
    slug: "kickoff-rebuilt-by-hand",
    issue: "Ops Note 02",
    tag: "Onboarding · Workspace",
    title: "A signed client should not restart the same setup",
    summary:
      "Kickoff drag is usually a missing workspace, not a missing process document. The same folder, access list, and note are rebuilt for every account.",
    readTime: "3 min read",
    published: "2026-12-20",
    serviceSlug: "client-onboarding",
    sections: [
      {
        heading: "Where kickoff stalls",
        body: [
          "The contract is signed. Someone creates the folder, asks for access, and copies last month's kickoff note.",
          "Each step waits on a person remembering. The client sees silence. The delivery team sees a project that has not started.",
        ],
      },
      {
        heading: "Why a checklist is not enough",
        body: [
          "A checklist still needs someone to open it, assign it, and chase it. If the trigger is a person, the first week depends on who is free.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "When the deal is marked signed, the workspace, checklist, and access request are created from the record you already have. The account lead starts from a filled note.",
        ],
      },
    ],
  },
  {
    slug: "friday-reporting",
    issue: "Ops Note 03",
    tag: "Reporting · Weekly ops",
    title: "Twelve retainer reports should not take a Friday",
    summary:
      "Weekly client reporting fails in the copy step. The numbers already exist in the tools. Someone still rebuilds the deck.",
    readTime: "3 min read",
    published: "2026-12-20",
    serviceSlug: "client-reporting",
    mathNote: "Example math below is illustrative. Use your own client count and hours per report.",
    sections: [
      {
        heading: "Where the week goes",
        body: [
          "Twelve retainer clients. Ninety minutes each to pull numbers, check them, and write the note. That is 18 hours, usually stacked on one day.",
          "The client does not need a new format. They need the same numbers, on time, with a note when something moved.",
        ],
      },
      {
        heading: "Example math",
        body: [
          "At an illustrative $80 an hour, 18 hours is $1,440 in one week. The cost is delivery time spent assembling a report the tools could have filled.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "The weekly pull reads the source tools, fills one report shape, and alerts the owner if a number is missing. Most agencies review the report, then send it.",
        ],
      },
    ],
  },
  {
    slug: "ops-that-repeat",
    issue: "Ops Note 04",
    tag: "Ops · Workflows",
    title: "If the same ops step repeats every client, it is a system",
    summary:
      "Agencies of 5–30 people often run intake, kickoff, and reporting as personal habits. The work is real. The method is not written down.",
    readTime: "3 min read",
    published: "2026-12-20",
    serviceSlug: "client-reporting",
    sections: [
      {
        heading: "Where the habit hides",
        body: [
          "One person knows which sheet to update. Another knows which client wants the report on Thursday. When they are out, the week slips.",
        ],
      },
      {
        heading: "What to systemise first",
        body: [
          "Start with the step that repeats for every client and does not need judgment: capture, route, remind, report. Leave scope calls and creative decisions with the team.",
        ],
      },
      {
        heading: "The fix",
        body: [
          "A 15-minute audit names the first system. The build is fixed price, shipped in 7–10 days, and run on the tools you already use.",
        ],
      },
    ],
  },
];
