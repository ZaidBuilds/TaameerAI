import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageHeader, PageCta } from "@/components/layout/PageShell";
import { pillarsWithProducts } from "@/config/products";
import { serviceDetails } from "@/config/services";

export const metadata: Metadata = {
  title: "Services: Websites, AI Agents & Automation | Taameer Studio",
  description:
    "Websites and landing pages, AI voice receptionists, WhatsApp agents, n8n workflow automation, custom AI agents and AI web apps for growing businesses in India and abroad.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndex() {
  const groups = pillarsWithProducts();
  // Continuous numbering across pillars: 01–06.
  const order = groups.flatMap((g) => g.products.map((p) => p.id));
  return (
    <PageShell>
      <PageHeader
        eyebrow="Services"
        title="Get customers. Answer them. Run the rest."
        intro="Six services in three jobs. Each fixes one place where a business loses customers or time. The free audit tells you which one pays first."
        crumbs={[{ label: "Services", href: "/services" }]}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        {groups.map((g, gi) => (
        <div key={g.id} className={gi > 0 ? "mt-16" : ""}>
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
          <h2 className="display text-[clamp(1.75rem,3vw,2.75rem)]">
            <span className="text-orange">0{gi + 1}</span> {g.name}
          </h2>
          <p className="max-w-[44ch] text-graphite">{g.promise}</p>
        </div>
        <ol className="border-t border-ink">
          {g.products.map((p) => {
            const i = order.indexOf(p.id);
            const d = serviceDetails[p.id];
            return (
              <li key={p.id} className="border-b border-rule">
                <Link
                  href={`/services/${p.slug}`}
                  className="group grid gap-6 py-10 transition-colors hover:bg-ink hover:text-sheet md:grid-cols-12 md:px-4"
                >
                  <span className="text-sm font-semibold text-orange md:col-span-1">0{i + 1}</span>
                  <div className="md:col-span-4">
                    <p className="text-sm text-graphite group-hover:text-sheet/70">{p.what}</p>
                    <h3 className="mt-1 text-3xl font-semibold tracking-tight">{p.name}</h3>
                  </div>
                  <p className="text-graphite group-hover:text-sheet/80 md:col-span-5">{d.headline} {p.body}</p>
                  <div className="text-sm md:col-span-2 md:text-right">
                    <p className="text-graphite group-hover:text-sheet/70">Typical build</p>
                    <p className="font-semibold">{d.timeline}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
        </div>
        ))}
        <p className="mt-12 text-graphite">
          Builds start from ₹19,999. Fixed quote after the audit. Third-party costs like call minutes and WhatsApp fees are billed at cost.
        </p>
      </section>

      <PageCta />
    </PageShell>
  );
}
