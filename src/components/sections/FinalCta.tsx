import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { site, whatsappDisplay, whatsappLink } from "@/config/site";
import BookingFlow from "@/components/interactive/BookingFlow";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";
import PillButton from "@/components/ui/PillButton";
import { WhatsAppIcon } from "@/components/interactive/WhatsAppButton";

const live = [
  { name: "gyannovaedu.com", href: "https://gyannovaedu.com" },
  { name: "icantake.in", href: "https://icantake.in" },
];

const facts = [
  ["Cost", "Free"],
  ["Length", "30 min"],
  ["You get", "Written plan"],
];

export default function FinalCta() {
  const wa = whatsappLink("Hi Taameer Studio, I'd like a free AI consultation.");
  const waNum = whatsappDisplay();
  return (
    <section id="book" className="px-3 py-3 md:px-5">
      <div className="rounded-[28px] bg-surface px-3 py-16 md:rounded-[36px] md:px-5 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-3 md:px-7 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Eyebrow live className="text-graphite">Free consultation</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.75rem,5.6vw,5.25rem)]">
              <Lines lines={["Free AI", <>consultation<span className="text-orange">.</span></>]} />
            </h2>
            <p data-reveal className="mt-6 max-w-[40ch] text-lg text-graphite">
              30 minutes with Zaid, our founder and lead AI engineer. We find where AI saves you the most time and money.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-2.5">
              {facts.map(([k, v], i) => (
                <div key={k} data-reveal style={{ "--i": i } as React.CSSProperties} className="rounded-[20px] bg-white p-4 md:p-5">
                  <dt className="eyebrow text-graphite">{k}</dt>
                  <dd className="mt-3 text-lg font-semibold leading-tight tracking-tight md:text-xl">{v}</dd>
                </div>
              ))}
            </dl>
            <p data-reveal className="mt-4 text-graphite">You keep the plan, even if you never hire us.</p>

            <div data-reveal className="mt-10">
              <p className="eyebrow text-graphite">Systems we built and run, live now</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {live.map((l) => (
                  <li key={l.name}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-white py-2 pl-4 pr-2 font-medium ring-1 ring-rule transition-[box-shadow] duration-300 hover:ring-ink"
                    >
                      {l.name}
                      <span aria-hidden className="flex h-7 w-7 items-center justify-center rounded-full bg-surface transition-[transform,background-color,color] duration-300 ease-[var(--ease-out)] group-hover:rotate-45 group-hover:bg-orange group-hover:text-white">
                        <ArrowUpRight size={13} weight="bold" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal className="mt-10 flex flex-wrap items-center gap-3">
              <p className="text-graphite">Prefer chat?</p>
              <PillButton href={wa ?? `mailto:${site.email}`} tone="dark" icon={<WhatsAppIcon size={16} />}>
                {wa ? `WhatsApp${waNum ? ` ${waNum}` : ""}` : site.email}
              </PillButton>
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
