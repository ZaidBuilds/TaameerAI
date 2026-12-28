import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";

const faqs = [
  {
    q: "Do you work with a business like mine?",
    a: "Yes, if you are a 5–30 person B2B agency: recruiting, performance marketing, leadgen, or a dev studio. The audit tells us which system to build first.",
  },
  {
    q: "Do we have to change our tools?",
    a: "No. The system writes into the CRM, workspace, and reporting tools you already use.",
  },
  {
    q: "What if the AI can't handle something?",
    a: "The system stops and alerts the owner. A person takes the exception. Nothing is left unmarked.",
  },
  {
    q: "Do I need new tools or a new number?",
    a: "No. We build on the CRM, workspace, and reporting tools you already use.",
  },
  {
    q: "Is my customer data safe?",
    a: "Data stays in your own tools. We do not sell or reuse it, and access is removed on request.",
  },
  {
    q: "What are the extra costs?",
    a: "Tool usage stays on your accounts. The build is $1,500–$2,500. Care is $400/mo.",
  },
  {
    q: "Do I have to take a monthly plan?",
    a: "No. The care plan is optional and you can cancel any month. You keep the system and your data.",
  },
  {
    q: "How fast can we go live?",
    a: "Production systems ship in 7–10 days after kickoff, once access and the brief are in.",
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
              <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-xl leading-none text-orange ring-1 ring-rule transition-transform duration-500 ease-[var(--ease-out)] group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[62ch] pb-6 text-graphite">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
