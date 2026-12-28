import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import { industries } from "@/config/industries";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Industries | ${site.name}`,
  description: "AI systems and ops for 5–30 person recruiting, performance marketing, leadgen, and dev studio agencies.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesIndex() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Agencies"
        title="Built for agencies of 5 to 30 people."
        intro="Recruiting, performance marketing, leadgen, and dev studios lose time in the same three places: intake, onboarding, and weekly reporting."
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
          Not listed? If you run client delivery with a small team, the same three systems usually apply.{" "}
          <Link href="/services" className="underline underline-offset-4 hover:text-ink">See all services</Link>.
        </p>
      </section>

      <PageCta />
    </PageShell>
  );
}
