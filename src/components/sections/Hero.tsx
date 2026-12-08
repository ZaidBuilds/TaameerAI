import { site, whatsappLink } from "@/config/site";
import Lines from "@/components/motion/Lines";
import WordRotator from "@/components/motion/WordRotator";
import Eyebrow from "@/components/ui/Eyebrow";
import PillButton from "@/components/ui/PillButton";
import HeroFeed from "@/components/sections/HeroFeed";

const rotating = ["handles them.", "answers calls.", "books them.", "follows up."] as const;

/** Dark rounded panel on the white page. Headline lines rise on load. */
export default function Hero() {
  const wa = whatsappLink();
  return (
    <section id="top" className="px-3 pt-[88px] md:px-5">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-panel text-white md:rounded-[36px]">
        {/* Soft orange glow + faint grid. Decorative. */}
        <div aria-hidden className="glow-orange pointer-events-none absolute -bottom-[300px] -right-[300px] -z-10 h-[800px] w-[800px]" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse at 30% 40%, #000 20%, transparent 75%)",
          }}
        />

        {/* grid-cols-1 caps the mobile column at the panel width; without it the feed's nowrap text widens it. */}
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 pb-10 pt-14 md:px-12 md:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-14">
          <div className="lg:col-span-7">
            <div className="intro" style={{ "--d": "100ms" } as React.CSSProperties}>
              <Eyebrow live className="text-white/70">
                {site.category} · Working worldwide
              </Eyebrow>
            </div>

            <h1 className="intro-lines display mt-8 text-[clamp(2.75rem,6.4vw,6rem)]">
              <Lines
                delay={150}
                lines={[
                  "Websites that",
                  "bring customers.",
                  <>
                    AI that <WordRotator words={rotating} className="text-orange" />
                  </>,
                ]}
              />
            </h1>

            <p
              style={{ "--d": "350ms" } as React.CSSProperties}
              className="intro mt-8 max-w-[46ch] text-lg leading-relaxed text-white/65"
            >
              {site.sub}
            </p>

            <div
              style={{ "--d": "450ms" } as React.CSSProperties}
              className="intro mt-10 flex flex-wrap items-center gap-3"
            >
              <PillButton href={site.bookHref} tone="light">
                {site.cta}
              </PillButton>
              <PillButton href={wa ?? "/whatsapp"} tone="ghost-dark">
                Chat on WhatsApp
              </PillButton>
            </div>
          </div>

          <div
            style={{ "--d": "550ms" } as React.CSSProperties}
            className="intro lg:col-span-5 lg:self-end"
          >
            <HeroFeed />
          </div>
        </div>

        <div className="mx-auto flex max-w-[1400px] items-center justify-between border-t border-white/10 px-6 py-5 md:px-12">
          <p className="eyebrow text-white/40">Audit first · Fixed price · We run it after launch</p>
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
