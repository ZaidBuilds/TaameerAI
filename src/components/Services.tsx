import Link from "next/link";
import { pillarsWithProducts } from "@/config/products";
import WhatsAppButton from "./WhatsAppButton";

const words = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const numberWord = (n: number) => words[n] ?? String(n);

export default function Services() {
  const groups = pillarsWithProducts();
  const total = groups.reduce((n, g) => n + g.products.length, 0);
  return (
    <section id="services" className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-32">
      <h2 className="display max-w-[16ch] text-[clamp(2.25rem,5vw,4.75rem)]">
        {numberWord(total)} services. {numberWord(groups.length)} jobs.
      </h2>
      <p className="mt-6 max-w-[56ch] text-lg text-graphite">
        Get customers, answer them, and run the business behind them. Start with the one that leaks most. The free audit tells you which.
      </p>

      <div className="mt-14 grid grid-cols-1 border-t border-ink md:grid-cols-3">
        {groups.map((g, gi) => (
          <div key={g.id} className="flex flex-col border-b border-rule md:border-b-0 md:border-r md:last:border-r-0">
            <div className={`p-8 ${gi === 0 ? "bg-orange text-[#15171a]" : ""}`}>
              <p className={`text-sm font-semibold ${gi === 0 ? "" : "text-orange"}`}>0{gi + 1}</p>
              <h3 className="display mt-3 text-[clamp(1.75rem,2.6vw,2.5rem)]">{g.name}</h3>
              <p className={`mt-3 max-w-[34ch] ${gi === 0 ? "" : "text-graphite"}`}>{g.promise}</p>
            </div>
            <ul className="flex flex-1 flex-col">
              {g.products.map((s) => (
                <li key={s.id} className="border-t border-rule">
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full flex-col gap-3 p-8 transition-colors hover:bg-ink hover:text-sheet"
                  >
                    <p className="text-sm text-graphite group-hover:text-sheet/70">{s.what}</p>
                    <span className="text-2xl font-semibold tracking-tight">{s.name}</span>
                    <p className="max-w-[40ch] text-graphite group-hover:text-sheet/80">{s.body}</p>
                    <span className="mt-2 text-sm font-semibold text-orange">Details →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-6">
        <p className="text-graphite">Not sure where to start? Ask us on WhatsApp or start with the free audit.</p>
        <WhatsAppButton label="Ask on WhatsApp" message="Hi Taameer, which service fits my business first?" />
      </div>
    </section>
  );
}
