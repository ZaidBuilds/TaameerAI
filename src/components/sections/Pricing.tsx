import Link from "next/link";
import { products } from "@/config/products";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";
import PillButton from "@/components/ui/PillButton";
import { site } from "@/config/site";

/** Home pricing: three production systems, one USD offer. */
export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-36">
      <Eyebrow className="text-graphite">Pricing</Eyebrow>
      <h2 className="display mt-6 max-w-[16ch] text-[clamp(2.5rem,5vw,4.75rem)]">
        <Lines lines={["One build price.", "Three systems."]} />
      </h2>
      <p data-reveal className="mt-6 max-w-[60ch] text-lg text-graphite">
        Each production system ships in 7–10 days. Fixed build $1,500–$2,500, 50% upfront. Ongoing care is $400/mo. Tool usage stays on your accounts.
      </p>

      <ul className="mt-12 space-y-2.5">
        {products.map((p) => (
          <li key={p.id} data-reveal>
            <Link
              href={`/services/${p.slug}`}
              className="group grid gap-4 border border-rule bg-surface p-6 transition-[background-color,border-color] duration-500 ease-[var(--ease-out)] hover:border-orange md:grid-cols-12 md:items-center md:px-8"
            >
              <div className="md:col-span-5">
                <p className="eyebrow text-graphite">{p.what}</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight">{p.name}</h3>
              </div>
              <p className="text-graphite md:col-span-4">7–10 days · fixed build · optional care</p>
              <div className="md:col-span-3 md:text-right">
                <p className="eyebrow text-graphite">build</p>
                <p className="text-2xl font-semibold tabular-nums">$1,500–$2,500</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-3 grid gap-6 border border-rule bg-surface p-8 md:grid-cols-3 md:p-10">
        <div>
          <p className="text-sm font-semibold text-orange">Step 1</p>
          <p className="mt-2 text-lg font-semibold">15-minute audit</p>
          <p className="mt-1 text-graphite">We name the system to build first. You keep the notes.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-orange">Step 2</p>
          <p className="mt-2 text-lg font-semibold">Fixed build</p>
          <p className="mt-1 text-graphite">$1,500–$2,500 in writing. 50% to start, 50% on delivery.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-orange">Step 3</p>
          <p className="mt-2 text-lg font-semibold">Care, $400/mo</p>
          <p className="mt-1 text-graphite">We monitor, fix, and adjust. Cancel any month.</p>
        </div>
      </div>

      <div className="mt-3 border border-rule p-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-orange">{site.capacityNote}</p>
            <p className="mt-1 max-w-[78ch] text-sm text-graphite">{site.guarantee}</p>
          </div>
          <Link href="/leak-check" className="text-sm font-semibold underline underline-offset-4 hover:text-orange">
            Estimate the weekly ops cost →
          </Link>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[70ch] text-sm text-graphite">
          Prices are in USD. The audit confirms which system to build first.
        </p>
        <PillButton href={site.bookHref} tone="orange">{site.cta}</PillButton>
      </div>
    </section>
  );
}
