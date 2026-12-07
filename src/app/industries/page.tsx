import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import { industries } from "@/config/industries";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Industries | ${site.name}`,
  description: "Websites, AI agents and automation shaped for clinics, coaching institutes, real estate and local businesses.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesIndex() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Industries"
        title="Same studio. Built around how your business runs."
        intro="Every industry loses customers in a different place. These are the ones we know best, with pages written for how they actually work."
        crumbs={[{ label: "Industries", href: "/industries" }]}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        <ul className="grid gap-px border border-ink bg-ink md:grid-cols-2">
          {industries.map((ind, i) => (
            <li key={ind.slug} className="bg-sheet">
              <Link
                href={ind.live ? `/industries/${ind.slug}` : site.bookHref}
                className="group flex h-full min-h-64 flex-col justify-between gap-8 p-8 transition-colors hover:bg-ink hover:text-sheet md:p-10"
              >
                <div>
                  <p className="text-sm font-semibold text-orange">0{i + 1}</p>
                  <h2 className="display mt-3 text-[clamp(1.75rem,3vw,2.75rem)]">{ind.name}</h2>
                  <p className="mt-4 max-w-[40ch] text-lg text-graphite group-hover:text-sheet/80">{ind.tile}</p>
                </div>
                <span className="text-sm font-semibold text-orange">
                  {ind.live ? "See how it works →" : "Talk to us about it →"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-graphite">
          Not listed? Most businesses lose customers in the same three places: being found, being answered and following up.{" "}
          <Link href="/services" className="underline underline-offset-4 hover:text-ink">See all services</Link>.
        </p>
      </section>

      <PageCta />
    </PageShell>
  );
}
