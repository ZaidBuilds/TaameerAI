"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/config/site";

const pains = ["Website not bringing leads", "Answering calls", "Replying to leads", "Data entry between tools", "Customer support questions", "Something else"];
const sizes = ["Just me", "2 to 10", "11 to 50", "50+"];

const base = "hide_gdpr_banner=1&background_color=f7f7f8&text_color=15171a&primary_color=ff4f00";

function Chip({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="min-h-12 border border-ink px-4 text-left font-semibold transition-colors hover:bg-orange hover:text-[#15171a] focus-visible:bg-orange focus-visible:text-[#15171a] active:translate-y-px"
    >
      {label}
    </button>
  );
}

/** Two one-tap questions (micro-commitment), then the calendar, prefilled. */
export default function BookingFlow() {
  const [pain, setPain] = useState<string | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(false);
  const router = useRouter();
  // Calendly only posts events to the parent when it knows the embedding domain.
  const [host, setHost] = useState("");

  // Calendly posts "calendly.event_scheduled" from its iframe once a slot is booked.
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

  const step = skipped ? 3 : !pain ? 1 : !size ? 2 : 3;
  const note = pain && size ? `Biggest time drain: ${pain}. Team size: ${size}.` : "";
  const embed = host ? `&embed_type=Inline&embed_domain=${encodeURIComponent(host)}` : "";
  const src = `${site.calendly}?${base}${embed}${note ? `&a1=${encodeURIComponent(note)}` : ""}`;

  return (
    <div className={`flex flex-col bg-sheet outline outline-1 outline-ink ${step === 3 ? "min-h-[640px]" : ""}`}>
      <div className="flex items-center justify-between border-b border-rule px-6 py-4 text-sm">
        <span className="font-semibold">Step {step} of 3</span>
        {step < 3 && (
          <button type="button" onClick={() => setSkipped(true)} className="text-graphite underline underline-offset-4 hover:text-ink">
            Skip to calendar
          </button>
        )}
        {step === 3 && (pain || size) && (
          <button
            type="button"
            onClick={() => {
              setPain(null);
              setSize(null);
              setSkipped(false);
            }}
            className="text-graphite underline underline-offset-4 hover:text-ink"
          >
            Change answers
          </button>
        )}
      </div>
      <div className="h-1 bg-rule" aria-hidden>
        <div className="h-full bg-orange transition-[width] duration-500 ease-out" style={{ width: `${(step / 3) * 100}%` }} />
      </div>

      {step === 1 && (
        <fieldset className="p-6 md:p-8">
          <legend className="text-2xl font-semibold tracking-tight">What eats most of your team&apos;s time?</legend>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {pains.map((p) => (
              <Chip key={p} label={p} onClick={() => setPain(p)} />
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset className="p-6 md:p-8">
          <legend className="text-2xl font-semibold tracking-tight">How big is your team?</legend>
          <div className="mt-6 grid grid-cols-2 gap-2">
            {sizes.map((s) => (
              <Chip key={s} label={s} onClick={() => setSize(s)} />
            ))}
          </div>
          <p className="mt-6 text-graphite">Noted: {pain?.toLowerCase()}. One more tap.</p>
        </fieldset>
      )}

      {step === 3 && (
        <div className="flex flex-1 flex-col">
          {note && (
            <p role="status" className="border-b border-rule px-6 py-4">
              Your audit will focus on <strong>{pain?.toLowerCase()}</strong>. Pick a time that works.
            </p>
          )}
          <iframe src={src} title="Book a free AI consultation with Taameer AI on Calendly" className="min-h-[660px] w-full flex-1" />
          <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="border-t border-rule px-6 py-4 text-sm text-graphite hover:text-ink">
            Calendar not loading? Open it in a new tab.
          </a>
        </div>
      )}
    </div>
  );
}
