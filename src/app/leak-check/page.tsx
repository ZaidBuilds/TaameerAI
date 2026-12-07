import type { Metadata } from "next";
import PageShell, { PageHeader } from "@/components/layout/PageShell";
import LeakCheck from "@/components/interactive/LeakCheck";
import { site } from "@/config/site";

// The free tool every "Comment LEAK" reel sends people to (docs/strategy/GROWTH_STRATEGY_6M.md §4).
export const metadata: Metadata = {
  title: `Free Business Leak Check | ${site.name}`,
  description:
    "Find out how much your business loses each month to missed calls, slow WhatsApp replies and manual work. Free, 2 minutes, no sign-up.",
  alternates: { canonical: "/leak-check" },
};

export default function LeakCheckPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Free tool"
        title="Business Leak Check."
        intro="Three places small businesses quietly lose money: missed calls, slow replies and manual work. Put in your own numbers. See your leak in rupees."
        crumbs={[{ label: "Leak Check", href: "/leak-check" }]}
      />
      <section className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
        <LeakCheck />
      </section>
    </PageShell>
  );
}
