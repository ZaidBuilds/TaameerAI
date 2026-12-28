import { site } from "@/config/site";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";
import PillButton from "@/components/ui/PillButton";
import HeroFeed from "@/components/sections/HeroFeed";

/** Full-bleed dark hero. Headline lines rise on load. */
export default function Hero() {
  return (
    <section id="top" className="border-b border-rule pt-[88px]">
      <div className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse at 30% 40%, #000 20%, transparent 75%)",
          }}
        />

        <div className="mx-auto grid min-w-0 max-w-[1400px] gap-12 px-5 pb-10 pt-14 md:px-8 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-14">
          <div className="min-w-0 lg:col-span-7">
            <div data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
              <Eyebrow live className="text-white/70">
                {site.category}
              </Eyebrow>
            </div>

            <h1 className="display mt-8 text-[clamp(3rem,7vw,6.5rem)]">
              <Lines
                delay={250}
                lines={["Systems that", "run the", <span key="agency">agency.</span>]}
              />
            </h1>

            <p
              data-reveal
              style={{ "--d": "650ms" } as React.CSSProperties}
              className="mt-8 max-w-[48ch] text-lg leading-relaxed text-white/65"
            >
              {site.sub}
            </p>

            <div
              data-reveal
              style={{ "--d": "780ms" } as React.CSSProperties}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <PillButton href={site.bookHref} tone="orange">
                {site.cta}
              </PillButton>
            </div>
          </div>

          <div
            data-reveal
            style={{ "--d": "900ms" } as React.CSSProperties}
            className="min-w-0 lg:col-span-5 lg:self-end"
          >
            <HeroFeed />
          </div>
        </div>

        <div className="mx-auto flex max-w-[1400px] items-center justify-between border-t border-white/10 px-5 py-5 md:px-8">
          <p className="eyebrow text-white/40">7–10 days · Fixed USD · Care after launch</p>
          <p className="eyebrow hidden items-center gap-3 text-white/40 sm:inline-flex">
            Scroll
            <span aria-hidden className="relative block h-px w-12 overflow-hidden bg-white/15">
              <span className="cue absolute inset-y-0 left-0 w-1/2 bg-white/70" />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
