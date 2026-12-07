import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";

const faqs = [
  {
    q: "Do you work with a business like mine?",
    a: "Yes. We build for stores, clinics, real estate, coaching, and service and product businesses. The free audit tells us what to build for you first.",
  },
  {
    q: "Will the AI sound robotic to my customers?",
    a: "No. Our voice and chat agents use natural language and speak Hindi, English or Hinglish. You can try a live demo before you decide.",
  },
  {
    q: "What if the AI can't handle something?",
    a: "It hands off cleanly: takes a message, forwards the call, or alerts your team on WhatsApp instantly. Nothing gets dropped.",
  },
  {
    q: "Do I need new tools or a new number?",
    a: "No. We build on what you already use: your website, number, Google Calendar, Sheets or CRM.",
  },
  {
    q: "Is my customer data safe?",
    a: "Data stays in your own tools. We don't sell or reuse it, and access is removed on request.",
  },
  {
    q: "What are the extra costs?",
    a: "Only usage: extra call minutes, Meta WhatsApp message fees and AI tokens, billed at cost. Most businesses stay inside plan.",
  },
  {
    q: "Do I have to take a monthly plan?",
    a: "No. The care plan is optional and you can cancel any month. You keep the system and your data.",
  },
  {
    q: "How fast can we go live?",
    a: "Most builds go live in 1 to 3 weeks after the audit. You get the exact date in your quote.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-36">
      <div className="md:col-span-4">
        <div className="md:sticky md:top-32">
          <Eyebrow className="text-graphite">FAQ</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2.5rem,5vw,4.75rem)]">
            <Lines lines={["Questions", "people ask."]} />
          </h2>
        </div>
      </div>
      <div className="space-y-2.5 md:col-span-8">
        {faqs.map((f, i) => (
          <details key={f.q} data-reveal style={{ "--i": i } as React.CSSProperties} className="group rounded-[20px] bg-surface px-6 transition-colors open:bg-surface md:px-8">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xl leading-none text-orange ring-1 ring-rule transition-transform duration-500 ease-[var(--ease-out)] group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[62ch] pb-6 text-graphite">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
