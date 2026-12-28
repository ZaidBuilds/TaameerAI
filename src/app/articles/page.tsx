import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageCta, PageHeader } from "@/components/layout/PageShell";
import { articles } from "@/config/articles";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: `Leak Report & Guides | ${site.name}`,
  description:
    "Practical breakdowns of where 5–30 person B2B agencies lose time: unqualified first calls, manual onboarding, and weekly reporting.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesIndexPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Ops notes"
        title="Where agencies leak delivery time."
        intro="Short breakdowns of intake, onboarding, and weekly reporting. Every number in the examples is illustrative. Use your own figures."
        crumbs={[{ label: "Articles", href: "/articles" }]}
      />

      <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
        <ol className="border-t border-ink">
          {articles.map((a) => (
            <li key={a.slug} className="border-b border-rule">
              <Link
                href={`/articles/${a.slug}`}
                className="group grid gap-4 py-10 transition-colors hover:bg-ink hover:text-sheet md:grid-cols-12 md:px-4"
              >
                <div className="md:col-span-3">
                  <p className="text-sm font-semibold text-orange">{a.issue}</p>
                  <p className="mt-1 text-sm text-graphite group-hover:text-sheet/70">{a.tag}</p>
                </div>
                <div className="md:col-span-7">
                  <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{a.title}</h2>
                  <p className="mt-3 text-graphite group-hover:text-sheet/80">{a.summary}</p>
                </div>
                <div className="flex items-center justify-between text-sm md:col-span-2 md:flex-col md:items-end md:justify-center">
                  <span className="text-graphite group-hover:text-sheet/70">{a.readTime}</span>
                  <span className="font-semibold text-orange md:mt-2">Read →</span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <PageCta line="Want us to name the first system to build?" />
    </PageShell>
  );
}
