"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/config/site";

const pains = [
  "Leads reach the first call unqualified",
  "Client onboarding is rebuilt by hand",
  "Weekly reporting takes a Friday",
  "The same ops step repeats every client",
  "Handoffs between tools break",
  "We need one of the three systems first",
];

const timelines = [
  "This week",
  "This month",
  "Next quarter",
  "Just exploring",
];

const budgets = [
  "$1,500 – $2,500 fixed build",
  "Build plus $400/mo care",
  "Not sure yet. Start with the audit.",
];

const base = "hide_gdpr_banner=1&background_color=0a0a0a&text_color=f4f4f2&primary_color=00ff88";

function Chip({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-14 border border-rule bg-surface px-5 text-left font-medium transition-[background-color,color,transform] duration-300 ease-[var(--ease-out)] hover:border-orange hover:text-orange focus-visible:border-orange active:scale-[0.98]"
    >
      {label}
    </button>
  );
}

/** Three one-tap discovery gates (Need, Timeline, Budget), then the calendar, prefilled. */
export default function BookingFlow() {
  const [pain, setPain] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(false);
  const router = useRouter();
  const [host, setHost] = useState("");

  useEffect(() => {
    setHost(window.location.host);
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      if (e.data && typeof e.data === "object" && e.data.event === "calendly.event_scheduled") {
        router.push("/thank-you");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [router]);

  const step = skipped ? 4 : !pain ? 1 : !timeline ? 2 : !budget ? 3 : 4;
  const note = pain && timeline && budget ? `Need: ${pain}. Timeline: ${timeline}. Budget: ${budget}.` : "";
  const embed = host ? `&embed_type=Inline&embed_domain=${encodeURIComponent(host)}` : "";
  const src = `${site.calendly}?${base}${embed}${note ? `&a1=${encodeURIComponent(note)}` : ""}`;

  return (
    <div className={`flex flex-col overflow-hidden border border-rule bg-surface ${step === 4 ? "min-h-[640px]" : ""}`}>
      <div className="flex items-center justify-between px-6 pb-3 pt-5 text-sm md:px-8">
        <span className="eyebrow text-graphite">{"//"} Step {step} of 4</span>
        {step < 4 && (
          <button type="button" onClick={() => setSkipped(true)} className="text-graphite underline underline-offset-4 hover:text-ink">
            Skip to calendar
          </button>
        )}
        {step === 4 && (pain || timeline || budget) && (
          <button
            type="button"
            onClick={() => {
              setPain(null);
              setTimeline(null);
              setBudget(null);
              setSkipped(false);
            }}
            className="text-graphite underline underline-offset-4 hover:text-ink"
          >
            Change answers
          </button>
        )}
      </div>
      <div className="mx-6 h-1 overflow-hidden bg-[#1c1c1c] md:mx-8" aria-hidden>
        <div className="h-full bg-orange transition-[width] duration-700 ease-[var(--ease-out)]" style={{ width: `${(step / 4) * 100}%` }} />
      </div>

      {step === 1 && (
        <fieldset className="p-6 md:p-8">
          <legend className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">Where is the agency losing the most time?</legend>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {pains.map((p) => (
              <Chip key={p} label={p} onClick={() => setPain(p)} />
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="p-6 md:p-8">
          <legend className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">When do you want this live?</legend>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {timelines.map((t) => (
              <Chip key={t} label={t} onClick={() => setTimeline(t)} />
            ))}
          </div>
          <p className="mt-6 text-graphite">Noted: {pain?.toLowerCase()}. Two quick taps left.</p>
        </fieldset>
      )}

      {step === 3 && (
        <fieldset className="p-6 md:p-8">
          <legend className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">Which commercial shape fits?</legend>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {budgets.map((b) => (
              <Chip key={b} label={b} onClick={() => setBudget(b)} />
            ))}
          </div>
          <p className="mt-6 text-sm text-graphite">The build stays $1,500–$2,500. This only helps us prepare the audit.</p>
        </fieldset>
      )}

      {step === 4 && (
        <div className="flex flex-1 flex-col">
          {note && (
            <p role="status" className="mx-6 mt-4 border border-rule bg-[#0a0a0a] px-5 py-3 md:mx-8">
              Audit prepared for <strong>{pain?.toLowerCase()}</strong> ({timeline?.toLowerCase()}). Pick a slot.
            </p>
          )}
          <iframe src={src} title="Book a 15-minute AI Ops Audit with Pellworth on Calendly" className="min-h-[660px] w-full flex-1" />
          <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="border-t border-rule px-6 py-4 text-sm text-graphite transition-colors hover:text-orange md:px-8">
            Calendar not loading? Open it in a new tab.
          </a>
        </div>
      )}
    </div>
  );
}
