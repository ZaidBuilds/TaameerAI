import Link from "next/link";
import { products } from "@/config/products";
import { serviceDetails } from "@/config/services";
import WhatsAppButton from "./WhatsAppButton";

/** Home pricing overview: each service's three bundles start here, details on the page. */
export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-32">
      <h2 className="display max-w-[18ch] text-[clamp(2.25rem,5vw,4.75rem)]">Clear prices. Three bundles each.</h2>
      <p className="mt-6 max-w-[60ch] text-lg text-graphite">
        Every service comes in Basic, Standard and Premium. Start free with an audit, then get a fixed quote. Call minutes, WhatsApp fees and AI tokens are billed at cost.
      </p>

      <ul className="mt-12 border-t border-ink">
        {products.map((p) => {
          const tiers = serviceDetails[p.id].tiers;
          const monthly = tiers.some((t) => t.monthly);
          return (
            <li key={p.id} className="border-b border-rule">
              <Link
                href={`/services/${p.slug}#pricing`}
                className="group grid gap-4 py-8 transition-colors hover:bg-ink hover:text-sheet md:grid-cols-12 md:items-baseline md:px-4"
              >
                <div className="md:col-span-5">
                  <p className="text-sm text-graphite group-hover:text-sheet/70">{p.what}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.name}</h3>
                </div>
                <p className="text-graphite group-hover:text-sheet/80 md:col-span-4">
                  Basic · Standard · Premium{monthly ? " · + care plan" : ""}
                </p>
                <div className="md:col-span-3 md:text-right">
                  <p className="text-sm text-graphite group-hover:text-sheet/70">from</p>
                  <p className="text-2xl font-semibold tabular-nums">{tiers[0].setup}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 grid gap-6 border border-ink p-6 md:grid-cols-3 md:p-8">
        <div>
          <p className="text-sm font-semibold text-orange">Step 1 · Free</p>
          <p className="mt-2 font-semibold">Audit</p>
          <p className="mt-1 text-graphite">30-minute call and a written plan within 24 hours. Yours to keep.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-orange">Step 2</p>
          <p className="mt-2 font-semibold">Fixed quote</p>
          <p className="mt-1 text-graphite">You pick a bundle. Price agreed in writing. 50% to start.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-orange">Step 3 · Optional</p>
          <p className="mt-2 font-semibold">Care plan</p>
          <p className="mt-1 text-graphite">We run, monitor and improve it. Cancel any month.</p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[70ch] text-sm text-graphite">
          Prices are in INR. International clients are quoted in USD after the audit.
        </p>
        <WhatsAppButton label="Get a fixed quote" message="Hi Taameer, I'd like a fixed quote after a quick audit." />
      </div>
    </section>
  );
}
