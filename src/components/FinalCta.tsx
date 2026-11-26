import { site, whatsappDisplay, whatsappLink } from "@/config/site";
import BookingFlow from "./BookingFlow";

const live = [
  { name: "gyannovaedu.com", href: "https://gyannovaedu.com" },
  { name: "icantake.in", href: "https://icantake.in" },
];

export default function FinalCta() {
  const wa = whatsappLink("Hi Taameer AI, I'd like a free AI consultation.");
  const waNum = whatsappDisplay();
  return (
    <section id="book" className="sheet-grid">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div className="md:col-span-5">
          <h2 className="display text-[clamp(2.5rem,6vw,5.75rem)]">
            Free AI consultation<span className="text-orange">.</span>
          </h2>
          <p className="mt-8 max-w-[40ch] text-lg text-graphite">
            30 minutes with Zaid, our founder and lead AI engineer. We find where AI saves you the most time and money.
          </p>

          <dl className="mt-10 grid grid-cols-3 border-t border-ink pt-6">
            {[
              ["Cost", "Free"],
              ["Length", "30 min"],
              ["You get", "Written plan"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm text-graphite">{k}</dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-graphite">You keep the plan, even if you never hire us.</p>

          <div className="mt-10 border-t border-rule pt-6">
            <p className="text-sm text-graphite">Systems we built and run, live now:</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
              {live.map((l) => (
                <li key={l.name}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline decoration-orange decoration-2 underline-offset-4">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-10 text-graphite">
            {wa ? "Prefer chat? " : "Prefer email? "}
            <a
              href={wa ?? `mailto:${site.email}?subject=${encodeURIComponent("Free AI consultation")}`}
              {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4"
            >
              {wa ? `Message us on WhatsApp${waNum ? ` (${waNum})` : ""}` : site.email}
            </a>
          </p>
        </div>

        <div className="md:col-span-7">
          <BookingFlow />
        </div>
      </div>
    </section>
  );
}
