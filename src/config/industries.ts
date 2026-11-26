import type { ProductId } from "./products";

// Industry landing pages under /industries/[slug].
// `live: false` = shown on the hub as "talk to us", no page yet.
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

export const industries: Industry[] = [
  {
    slug: "clinics",
    name: "Clinics",
    tile: "Every patient call answered, booked and confirmed on WhatsApp.",
    live: true,
    eyebrow: "AI front desk for clinics",
    seoTitle: "AI Receptionist & Front Desk for Clinics in India",
    headline: "Never miss a patient call again.",
    intro:
      "An AI front desk for your clinic. It answers calls in Hindi and English, books the slot into your calendar and confirms on WhatsApp. Live in about 10 days, run by us.",
    pains: [
      { quote: "Call miss ho jaati hai.", detail: "Lunch, rush hour and after closing: the phone rings and nobody picks up." },
      { quote: "Raat ko koi nahi uthata.", detail: "Patients call at 9 pm, get no answer and book the clinic down the road." },
      { quote: "Patient confirm karke aata nahi.", detail: "No-shows leave empty slots, and nobody had time to send a reminder." },
      { quote: "WhatsApp ka reply late jaata hai.", detail: "Messages wait for hours while the desk handles patients in front of them." },
    ],
    calculator: true,
    rayDemo: true,
    packages: [
      {
        name: "Missed-Call Rescue",
        contents: ["Missed call → instant WhatsApp reply", "Booking link in the reply", "Appointment reminders"],
        setup: "from ₹19,999",
        monthly: "+ ₹2,999/mo",
      },
      {
        name: "AI Front Desk",
        featured: true,
        contents: ["Everything in Missed-Call Rescue", "Voice agent on your clinic number, Hindi + English", "Calendar booking + WhatsApp confirmation", "Weekly report of every call"],
        setup: "₹44,999",
        monthly: "+ ₹6,999/mo",
      },
      {
        name: "Clinic Growth System",
        contents: ["Everything in AI Front Desk", "Google review requests after visits", "Recall and no-show campaigns", "Clinic website or landing page"],
        setup: "₹89,999+",
        monthly: "+ ₹14,999/mo",
      },
    ],
    steps: [
      { title: "Patient calls", body: "Your number rings. If the desk is busy or closed, the AI answers." },
      { title: "AI answers", body: "Timings, fees, doctors, directions, in Hindi or English." },
      { title: "Slot booked", body: "It checks your calendar and books a free slot." },
      { title: "WhatsApp confirm", body: "Patient gets a confirmation and a reminder. You get a summary." },
    ],
    segments: ["Dental", "Eye", "Skin & hair", "Physiotherapy", "IVF & fertility", "Diagnostic labs"],
    serviceIds: ["voice", "chat", "web"],
    caseId: "ray",
    ctaLine: "Find out how many calls you miss. Free.",
    faqs: [
      { q: "Is patient data safe?", a: "Bookings and call logs stay in your own calendar and accounts. We never use your patients' data to train public AI models." },
      { q: "Will patients understand the AI?", a: "It speaks short, natural Hindi or English. You listen to test calls and approve the voice before it goes live." },
      { q: "What if a patient needs a real person?", a: "It forwards the call or sends your staff an instant WhatsApp alert. It never gives medical advice." },
      { q: "What does it cost to run each month?", a: "The package fee plus call minutes and WhatsApp fees billed at cost. You see the expected monthly total before you sign." },
      { q: "Do I need new software or a new number?", a: "No. It works with your existing number and Google Calendar, or your clinic software where possible." },
    ],
  },
  {
    slug: "education",
    name: "Coaching & education",
    tile: "Courses, live classes, payments and student updates in one platform.",
    live: true,
    eyebrow: "For coaching institutes and educators",
    seoTitle: "Websites, LMS & WhatsApp Automation for Coaching Institutes",
    headline: "Run your institute from one platform, not ten chats.",
    intro:
      "Websites, learning platforms and WhatsApp automation for coaching institutes and educators. Admissions, payments, live classes and reminders handled by the system, like the Gyannova platform we built.",
    pains: [
      { quote: "Fees chase karni padti hai.", detail: "Payments arrive by UPI screenshots, and someone matches them by hand." },
      { quote: "Class ka link sabko bhejna padta hai.", detail: "Zoom links, timings and changes go out one chat at a time." },
      { quote: "Enquiry aayi, reply kal gaya.", detail: "Admission enquiries from ads and Instagram wait until someone is free." },
      { quote: "Sab data alag-alag jagah hai.", detail: "Students in one sheet, payments in another, attendance in a register." },
    ],
    steps: [
      { title: "Student enquires", body: "On the website, WhatsApp or an ad. The agent replies in seconds." },
      { title: "Enrols and pays", body: "Razorpay checkout with an automatic receipt." },
      { title: "Joins classes", body: "Live classes are created and links sent on WhatsApp." },
      { title: "Stays on track", body: "Reminders, updates and progress without anyone typing them." },
    ],
    segments: ["Coaching institutes", "Online educators", "Test prep", "Skill and language courses", "Colleges and departments"],
    serviceIds: ["apps", "web", "chat"],
    caseId: "gyannova",
    ctaLine: "Find out what your institute can stop doing by hand.",
    faqs: [
      { q: "Can students pay online?", a: "Yes. Razorpay checkout with UPI, cards and net banking, with receipts sent automatically." },
      { q: "Do you build on Zoom or Google Meet?", a: "Gyannova uses Zoom with automatic class creation. We pick what fits your institute." },
      { q: "Who owns the platform?", a: "You do. Code, domain, hosting and every account are in your name at launch." },
    ],
  },
  {
    slug: "real-estate",
    name: "Real estate",
    tile: "Every property enquiry answered and site visits booked.",
    live: false,
  },
  {
    slug: "local-business",
    name: "Shops & local services",
    tile: "A website that brings walk-ins, and WhatsApp that never sleeps.",
    live: false,
  },
];

export const liveIndustries = industries.filter((i) => i.live);
