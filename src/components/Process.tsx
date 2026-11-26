// A real sequence, so numerals carry meaning here.
const steps = [
  { title: "Understand", when: "30 min, free", body: "A call about how your business runs, where time goes and what slips through." },
  { title: "Audit", when: "Within 24 hours", body: "A written report: what to automate, what to leave alone, and the expected payoff." },
  { title: "Implement", when: "1 to 3 weeks", body: "We build the AI system on your tools and test it with your real data." },
  { title: "Run and improve", when: "Monthly", body: "We monitor, fix and tune it, so it gets better every month." },
];

export default function Process() {
  return (
    <section id="process" className="bg-ink py-24 text-sheet md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <h2 className="display max-w-[14ch] text-[clamp(2.25rem,5vw,4.75rem)]">Audit first. Then we build.</h2>
        <ol className="mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="display block text-[clamp(4rem,8vw,7.5rem)] tabular-nums text-orange">{i + 1}</span>
              <div className="mt-6 border-t border-sheet/25 pt-5">
                <h3 className="flex items-baseline justify-between text-xl font-semibold">
                  {s.title}
                  <span className="text-sm font-normal text-sheet/60">{s.when}</span>
                </h3>
                <p className="mt-3 text-sheet/70">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
