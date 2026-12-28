import type { Metadata } from "next";
import PageShell, { PageHeader } from "@/components/layout/PageShell";
import LeakCheck from "@/components/interactive/LeakCheck";
import { site } from "@/config/site";

// The free tool every "Comment LEAK" reel sends people to (docs/strategy/GROWTH_STRATEGY_6M.md §4).
export const metadata: Metadata = {
  title: `Agency Ops Cost Check | ${site.name}`,
  description:
    "Estimate the monthly cost of unqualified first calls, manual onboarding, and weekly reporting. Free, 2 minutes, no sign-up.",
  alternates: { canonical: "/leak-check" },
};

export default function LeakCheckPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Free tool"
        title="Agency ops cost check."
        intro="Three places a 5–30 person agency loses delivery time: unqualified first calls, manual onboarding, and weekly reporting. Put in your own numbers. See the cost in USD."
        crumbs={[{ label: "Ops cost check", href: "/leak-check" }]}
      />
      <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
        <LeakCheck />
      </section>
    </PageShell>
  );
}
