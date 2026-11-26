// Real marks from Simple Icons (CC0), self-hosted in /public/logos, tinted with CSS masks.
const logos = [
  { slug: "n8n", name: "n8n" },
  { slug: "whatsapp", name: "WhatsApp" },
  { slug: "claude", name: "Claude" },
  { slug: "razorpay", name: "Razorpay" },
  { slug: "notion", name: "Notion" },
  { slug: "googlecalendar", name: "Google Calendar" },
  { slug: "nextdotjs", name: "Next.js" },
];

export default function ProofStrip() {
  return (
    <section aria-label="Built with" className="mx-auto max-w-[1400px] px-5 py-14 md:px-8">
      <ul className="grid grid-cols-4 items-center gap-y-10 md:grid-cols-7">
        {logos.map((l) => (
          <li key={l.slug} className="flex justify-center">
            <span
              role="img"
              aria-label={l.name}
              className="block h-7 w-7 bg-graphite transition-colors hover:bg-ink"
              style={{
                mask: `url(/logos/${l.slug}.svg) center / contain no-repeat`,
                WebkitMask: `url(/logos/${l.slug}.svg) center / contain no-repeat`,
              }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
