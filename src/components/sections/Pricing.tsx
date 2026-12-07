import Link from "next/link";
import { products } from "@/config/products";
import { serviceDetails } from "@/config/services";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";
import PillButton from "@/components/ui/PillButton";
import { site, whatsappLink } from "@/config/site";

/** Home pricing overview: each service's three bundles start here, details on the page. */
export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-36">
      <Eyebrow className="text-graphite">Pricing</Eyebrow>
      <h2 className="display mt-6 max-w-[18ch] text-[clamp(2.5rem,5vw,4.75rem)]">
        <Lines lines={["Clear prices.", "Three bundles each."]} />
      </h2>
      <p data-reveal className="mt-6 max-w-[60ch] text-lg text-graphite">
        Every service comes in Basic, Standard and Premium. Start free with an audit, then get a fixed quote. Call minutes, WhatsApp fees and AI tokens are billed at cost.
      </p>

      <ul className="mt-12 space-y-2.5">
        {products.map((p) => {
          const tiers = serviceDetails[p.id].tiers;
          const monthly = tiers.some((t) => t.monthly);
          return (
            <li key={p.id} data-reveal>
              <Link
                href={`/services/${p.slug}#pricing`}
                className="group grid gap-4 rounded-[20px] bg-surface p-6 transition-[background-color,transform] duration-500 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-panel hover:text-white md:grid-cols-12 md:items-center md:px-8"
              >
                <div className="md:col-span-5">
                  <p className="eyebrow text-graphite group-hover:text-white/50">{p.what}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.name}</h3>
                </div>
                <p className="text-graphite group-hover:text-white/70 md:col-span-4">
                  Basic · Standard · Premium{monthly ? " · + care plan" : ""}
                </p>
                <div className="md:col-span-3 md:text-right">
                  <p className="eyebrow text-graphite group-hover:text-white/50">from</p>
                  <p className="text-2xl font-semibold tabular-nums">{tiers[0].setup}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-3 grid gap-6 rounded-[24px] bg-panel p-8 text-white md:grid-cols-3 md:p-10">
        <div>
          <p className="text-sm font-semibold text-orange">Step 1 · Free</p>
          <p className="mt-2 text-lg font-semibold">Audit</p>
          <p className="mt-1 text-white/65">30-minute call and a written plan within 24 hours. Yours to keep.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-orange">Step 2</p>
          <p className="mt-2 text-lg font-semibold">Fixed quote</p>
          <p className="mt-1 text-white/65">You pick a bundle. Price agreed in writing. 50% to start.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-orange">Step 3 · Optional</p>
          <p className="mt-2 text-lg font-semibold">Care plan</p>
          <p className="mt-1 text-white/65">We run, monitor and improve it. Cancel any month.</p>
        </div>
      </div>

      <div className="mt-3 rounded-[20px] border border-rule bg-sheet p-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-orange">{site.capacityNote}</p>
            <p className="mt-1 max-w-[78ch] text-sm text-graphite">{site.guarantee}</p>
          </div>
          <Link href="/leak-check" className="text-sm font-semibold underline underline-offset-4 hover:text-orange">
            Calculate your monthly leak →
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[70ch] text-sm text-graphite">
          Prices are in INR. International clients are quoted in USD after the audit.
        </p>
        <PillButton href={whatsappLink("Hi Taameer, I'd like a fixed quote after a quick audit.") ?? "/whatsapp"} tone="dark">Get a fixed quote</PillButton>
      </div>
    </section>
  );
}
