"use client";

import { useEffect, useRef } from "react";
import { afterIdle } from "@/lib/afterIdle";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";

// A real sequence, so numerals carry meaning here.
const steps = [
  { title: "Understand", when: "30 min, free", body: "A call about how your business runs, where time goes and what slips through." },
  { title: "Audit", when: "Within 24 hours", body: "A written report: what to automate, what to leave alone, and the expected payoff." },
  { title: "Implement", when: "1 to 3 weeks", body: "We build the AI system on your tools and test it with your real data." },
  { title: "Run and improve", when: "Monthly", body: "We monitor, fix and tune it, so it gets better every month." },
];

/**
 * Desktop: section pins and the cards slide sideways as you scroll down.
 * Mobile and reduced motion: a plain vertical list.
 */
export default function Process() {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let kill = () => {};
    const cancelIdle = afterIdle(async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !wrap.current || !track.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const el = track.current!;
        const dist = () => Math.max(0, el.scrollWidth - el.clientWidth);
        gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: wrap.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
      kill = () => mm.revert();
    });
    return () => {
      cancelled = true;
      cancelIdle();
      kill();
    };
  }, []);

  return (
    <section ref={wrap} id="process" className="px-3 py-3 md:px-5">
      <div className="flex min-h-[calc(100dvh-24px)] flex-col justify-center overflow-hidden rounded-[28px] bg-panel py-20 text-white md:rounded-[36px]">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
          <Eyebrow className="text-white/50">How it works</Eyebrow>
          <h2 className="display mt-6 text-[clamp(2.5rem,5vw,4.75rem)]">
            <Lines lines={["Audit first.", <span key="b" className="text-white/40">Then we build.</span>]} />
          </h2>
        </div>

        <ol
          ref={track}
          className="mx-auto mt-14 flex w-full max-w-[1400px] flex-col gap-3 px-6 md:px-12 lg:flex-row lg:gap-4"
        >
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ "--i": i } as React.CSSProperties}
              className="flex shrink-0 flex-col rounded-[24px] border border-white/10 bg-white/[0.04] p-7 lg:min-h-[400px] lg:w-[min(440px,38vw)]"
            >
              <div className="flex items-start justify-between">
                <span className="display text-[clamp(4.5rem,8vw,8rem)] tabular-nums text-orange">{i + 1}</span>
                <span className="eyebrow mt-3 rounded-full border border-white/15 px-3 py-1.5 text-white/60">{s.when}</span>
              </div>
              <div className="mt-auto pt-10">
                <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 max-w-[36ch] text-white/65">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
