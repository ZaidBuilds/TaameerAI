import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { pillarsWithProducts } from "@/config/products";
import { whatsappLink } from "@/config/site";
import Lines from "@/components/motion/Lines";
import Eyebrow from "@/components/ui/Eyebrow";
import PillButton from "@/components/ui/PillButton";

const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const numberWord = (n: number) => words[n] ?? String(n);

export default function Services() {
  const groups = pillarsWithProducts();
  const total = groups.reduce((n, g) => n + g.products.length, 0);
  const wa = whatsappLink("Hi Taameer, which service fits my business first?");

  return (
    <section id="services" className="px-3 md:px-5">
      <div className="rounded-[28px] bg-surface px-3 py-20 md:rounded-[36px] md:px-5 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-3 md:px-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow className="text-graphite">What we do</Eyebrow>
            <h2 className="display mt-6 text-[clamp(2.5rem,5vw,4.75rem)]">
              <Lines lines={[`${numberWord(total)} services.`, `${numberWord(groups.length)} jobs.`]} />
            </h2>
          </div>
          <p data-reveal className="max-w-[44ch] text-lg text-graphite lg:col-span-5">
            Get customers, answer them, and run the business behind them. Start with the one that leaks most. The free audit tells you which.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1400px] gap-3 md:grid-cols-3">
          {groups.map((g, gi) => (
            <div
              key={g.id}
              data-reveal
              style={{ "--i": gi } as React.CSSProperties}
              className={`flex flex-col rounded-[24px] p-3 ${gi === 0 ? "bg-panel text-white" : "bg-white"}`}
            >
              <div className="p-5 pb-8">
                <p className={`font-mono text-xs ${gi === 0 ? "text-orange" : "text-graphite"}`}>0{gi + 1}</p>
                <h3 className="mt-10 text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold leading-none tracking-[-0.04em]">{g.name}</h3>
                <p className={`mt-4 max-w-[32ch] ${gi === 0 ? "text-white/65" : "text-graphite"}`}>{g.promise}</p>
              </div>
              <ul className="mt-auto space-y-2">
                {g.products.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services/${s.slug}`}
                      className={`group flex items-center gap-4 rounded-[18px] p-5 transition-[background-color,transform] duration-500 ease-[var(--ease-out)] hover:-translate-y-0.5 ${
                        gi === 0 ? "bg-white/[0.06] hover:bg-white/[0.12]" : "bg-surface hover:bg-[#ebebe8]"
                      }`}
                    >
                      <span className="flex-1">
                        <span className="block text-lg font-semibold tracking-tight">{s.name}</span>
                        <span className={`mt-1 block text-sm ${gi === 0 ? "text-white/60" : "text-graphite"}`}>{s.what}</span>
                      </span>
                      <span
                        aria-hidden
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-500 ease-[var(--ease-out)] group-hover:rotate-45 group-hover:bg-orange group-hover:text-white ${
                          gi === 0 ? "bg-white/10" : "bg-white"
                        }`}
                      >
                        <ArrowUpRight size={16} weight="bold" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          data-reveal
          className="mx-auto mt-3 flex max-w-[1400px] flex-wrap items-center justify-between gap-4 rounded-[24px] bg-white p-6 md:px-8"
        >
          <p className="text-lg font-medium">Not sure where to start? Ask us. We reply fast.</p>
          <PillButton href={wa ?? "/whatsapp"} tone="dark">
            Ask on WhatsApp
          </PillButton>
        </div>
      </div>
    </section>
  );
}
