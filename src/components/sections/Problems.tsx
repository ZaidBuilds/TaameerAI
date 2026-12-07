"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";

const problems = [
  {
    p: "Leads message at night. Nobody replies.",
    fix: "A WhatsApp agent replies in seconds, asks the right questions and books the call.",
    service: "WhatsApp and chat agents",
  },
  {
    p: "Calls go to voicemail.",
    fix: "A voice agent answers every call, books into your calendar and sends the confirmation.",
    service: "AI voice agents",
  },
  {
    p: "Your team copies data between five tools.",
    fix: "One n8n workflow moves forms, CRM, sheets and invoices without anyone touching them.",
    service: "Workflow automation",
  },
  {
    p: "Customers ask the same twenty questions.",
    fix: "An agent trained on your documents answers with sources and hands hard cases to a human.",
    service: "Custom AI agents",
  },
  {
    p: "The website looks fine but brings in nothing.",
    fix: "A fast site with a chat agent, instant booking and lead tracking built in.",
    service: "AI-powered web apps",
  },
];

export default function Problems() {
  const [open, setOpen] = useState(0);

  return (
    <section aria-labelledby="problems-title">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:px-8 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="text-graphite">Where businesses leak</Eyebrow>
            <h2 id="problems-title" className="display mt-6 text-[clamp(2.5rem,5vw,4.75rem)]">
              <Lines lines={["Sound", "familiar?"]} />
            </h2>
            <p data-reveal className="mt-6 max-w-[34ch] text-lg text-graphite">
              Five leaks we fix most. Open one to see the fix.
            </p>
          </div>
        </div>
        <ul className="space-y-3 lg:col-span-8">
          {problems.map((x, i) => {
            const on = open === i;
            return (
              <li key={x.p} data-reveal style={{ "--i": i } as React.CSSProperties} className={`rounded-[22px] transition-colors duration-500 ${on ? "bg-surface" : "hover:bg-surface/60"}`}>
                <button
                  aria-expanded={on}
                  aria-controls={`fix-${i}`}
                  onClick={() => setOpen(on ? -1 : i)}
                  className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 px-5 py-6 text-left md:px-8 md:py-7"
                >
                  <span className="font-mono text-xs tabular-nums text-graphite">0{i + 1}</span>
                  <span className={`text-[clamp(1.375rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-tight transition-colors ${on ? "text-ink" : "text-graphite hover:text-ink"}`}>
                    {x.p}
                  </span>
                  <span aria-hidden className={`flex h-11 w-11 items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 ease-[var(--ease-out)] ${on ? "rotate-45 bg-orange text-white" : "bg-white text-ink ring-1 ring-rule"}`}>
                    <Plus size={18} weight="bold" />
                  </span>
                </button>
                <div
                  id={`fix-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-4 px-5 pb-8 md:grid-cols-12 md:px-8 md:pl-[4.25rem]">
                      <p className="text-lg md:col-span-8">{x.fix}</p>
                      <p className="eyebrow self-end text-orange md:col-span-4 md:text-right">{x.service}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
