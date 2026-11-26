const faqs = [
  {
    q: "Will the AI sound robotic to my customers?",
    a: "No. Ray uses natural voices and speaks Hindi, English or Hinglish. Call the demo line and judge yourself.",
  },
  {
    q: "What if a caller asks something the AI can't handle?",
    a: "It takes a message and forwards the call or sends your team a WhatsApp alert instantly. Nothing gets dropped.",
  },
  {
    q: "Do I need to change my phone number?",
    a: "No. We forward missed or after-hours calls from your existing number.",
  },
  {
    q: "Is my customer data safe?",
    a: "Data stays in your own Google Calendar, Sheet or CRM. We don't sell or reuse it, and access is removed on request.",
  },
  {
    q: "What are the extra costs?",
    a: "Only usage: extra call minutes, Meta WhatsApp message fees and AI tokens, billed at cost. Most businesses stay inside plan.",
  },
  {
    q: "Do I have to take a monthly plan?",
    a: "No. The care plan is optional and you can cancel any month. You keep the system and your data.",
  },
  {
    q: "How fast can we go live?",
    a: "Most systems go live in 1 to 3 weeks after the audit. You get the exact date in your quote.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
      <h2 className="display text-[clamp(2.25rem,5vw,4.75rem)] md:col-span-4">Questions people ask</h2>
      <div className="border-t border-ink md:col-span-8">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-rule">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden className="text-2xl leading-none text-orange transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-[62ch] pb-6 text-graphite">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
