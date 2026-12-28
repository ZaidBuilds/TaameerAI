import { site } from "@/config/site";
import BookingFlow from "@/components/interactive/BookingFlow";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";
import PillButton from "@/components/ui/PillButton";

const facts = [
  ["Cost", "Free"],
  ["Length", "15 min"],
  ["You get", "The first system"],
];

export default function FinalCta() {
  return (
    <section id="book" className="border-t border-rule">
      <div className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Eyebrow live className="text-graphite">AI Ops audit</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.75rem,5.6vw,5.25rem)]">
              <Lines lines={["Book the", <>audit<span className="text-orange">.</span></>]} />
            </h2>
            <p data-reveal className="mt-6 max-w-[40ch] text-lg text-graphite">
              15 minutes with Zaid. We look at intake, onboarding, and reporting, and name the system to build first.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-2.5">
              {facts.map(([k, v], i) => (
                <div key={k} data-reveal style={{ "--i": i } as React.CSSProperties} className="border border-rule bg-surface p-4 md:p-5">
                  <dt className="eyebrow text-graphite">{k}</dt>
                  <dd className="mt-3 text-lg font-semibold leading-tight tracking-tight md:text-xl">{v}</dd>
                </div>
              ))}
            </dl>
            <p data-reveal className="mt-4 text-graphite">You keep the notes, even if you never hire us.</p>

            <div data-reveal className="mt-10">
              <PillButton href={site.bookHref} tone="orange">
                {site.cta}
              </PillButton>
            </div>

            <div data-reveal className="mt-8">
              <a href={`mailto:${site.email}`} className="text-graphite underline underline-offset-4 hover:text-orange">
                {site.email}
              </a>
            </div>
          </div>

          <div data-reveal="scale" className="lg:col-span-7">
            <BookingFlow />
          </div>
        </div>
      </div>
    </section>
  );
}
