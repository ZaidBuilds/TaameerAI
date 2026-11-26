"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "@phosphor-icons/react";
import { site } from "@/config/site";
import { heroPairs } from "@/config/heroPairs";
import WhatsAppButton from "./WhatsAppButton";
import heroImg from "../../public/img/clinic-night.webp";

const STEP_MS = 3200;

/**
 * Headline = problem, then fix. Loops forever. WCAG 2.2.2: visible pause
 * button, pauses while keyboard focus is inside or the tab is hidden, and
 * starts paused under prefers-reduced-motion.
 */
export default function Hero() {
  const [i, setI] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Content paints immediately (fast LCP). Only later swaps animate.
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setUserPaused(true);
    const onVis = () => setHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const paused = userPaused || focusPaused || hidden;

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => {
      setMoved(true);
      setI((n) => (n + 1) % heroPairs.length);
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [i, paused]);

  const pair = heroPairs[i];

  return (
    <section
      id="top"
      onFocus={(e) => {
        // Keyboard focus only; mouse clicks on the bars keep the loop running.
        if ((e.target as HTMLElement).matches(":focus-visible")) setFocusPaused(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusPaused(false);
      }}
      className="sheet-grid mx-auto grid min-h-[100dvh] max-w-[1400px] grid-cols-1 gap-y-10 px-5 pb-12 pt-24 md:grid-cols-12 md:px-8"
    >
      <div className="flex flex-col justify-end md:col-span-7 md:pr-10">
        <p className="text-sm font-semibold text-orange">{site.category} · India</p>
        <h1 className="display mt-5 text-[clamp(2.5rem,5.6vw,5.75rem)]">
          <span className="block">Websites that bring customers.</span>
          <span className="block text-graphite">
            AI that handles them<span className="text-orange">.</span>
          </span>
        </h1>

        <p aria-hidden className="mt-8 flex flex-wrap items-baseline gap-x-3 text-[clamp(1.25rem,2.2vw,1.875rem)] font-semibold leading-tight">
          <span className="block overflow-hidden pb-[0.08em]">
            <span key={`p${i}`} className={`${moved ? "swap-in" : ""} block text-graphite`}>{pair.problem}</span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span key={`f${i}`} className={`${moved ? "swap-in-late" : ""} block`}>
              {pair.fix}
              <span className="text-orange">.</span>
            </span>
          </span>
        </p>

        <div className="mt-4 flex items-center">
          <div className="flex gap-1.5" role="group" aria-label="Show a problem and its fix">
            {heroPairs.map((p, n) => (
              <button
                key={p.problem}
                type="button"
                onClick={() => {
                  setMoved(true);
                  setI(n);
                }}
                aria-label={`${p.problem} ${p.fix}`}
                aria-pressed={n === i}
                className="group flex h-6 w-12 items-center"
              >
                <span className="relative block h-1 w-full overflow-hidden bg-rule group-hover:bg-graphite">
                  {n === i && (
                    <span
                      key={`bar${i}`}
                      className="hero-progress absolute inset-0 bg-orange"
                      style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setUserPaused((v) => !v)}
            aria-label={userPaused ? "Play headline rotation" : "Pause headline rotation"}
            className="ml-3 flex h-8 w-8 items-center justify-center text-graphite transition-colors hover:text-ink"
          >
            {userPaused ? <Play size={16} weight="fill" aria-hidden /> : <Pause size={16} weight="fill" aria-hidden />}
          </button>
        </div>

        <p className="mt-6 max-w-[48ch] text-lg text-graphite md:text-xl">{site.sub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#book"
            className="inline-flex min-h-13 items-center bg-orange px-7 text-base font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {site.cta}
          </a>
          <WhatsAppButton label="WhatsApp audit" className="min-h-13" />
        </div>
      </div>

      <figure className="relative overflow-hidden md:col-span-5 md:self-end">
        <Image
         
          src={heroImg}
          alt="An empty reception desk at night, desk phone and mobile waiting on the counter, an orange chair beside it."
          priority
          placeholder="blur"
          sizes="(min-width: 768px) 40vw, 100vw"
          className="h-auto w-full object-cover"
        />
        <figcaption className="mt-3 flex flex-col gap-0.5 text-sm sm:flex-row sm:items-baseline sm:gap-2">
          <span className="font-semibold">The fix:</span>
          <span key={`s${i}`} className={`${moved ? "swap-in" : ""} text-graphite`}>{pair.system}</span>
        </figcaption>
      </figure>
    </section>
  );
}
