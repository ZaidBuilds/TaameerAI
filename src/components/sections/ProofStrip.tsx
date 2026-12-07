import { products } from "@/config/products";
import Marquee from "@/components/motion/Marquee";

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

/** Two moving rows: what we build (big), then what we build with (logos). */
export default function ProofStrip() {
  return (
    <section aria-label="What we build and the tools we use" className="py-14 md:py-20">
      <h2 className="sr-only">What we build</h2>
      <Marquee duration={48}>
        {products.map((p) => (
          <span key={p.id} className="flex items-center">
            <span className="px-6 text-[clamp(2rem,5vw,4.5rem)] font-semibold tracking-[-0.04em] md:px-10">{p.what}</span>
            <span aria-hidden className="h-3 w-3 rotate-45 bg-orange" />
          </span>
        ))}
      </Marquee>

      <div className="mx-auto mt-12 flex max-w-[1400px] items-center gap-6 px-5 md:px-8">
        <p className="eyebrow shrink-0 text-graphite">Built with</p>
        <Marquee duration={30} reverse className="flex-1">
          <ul className="flex items-center">
            {logos.map((l) => (
              <li key={l.slug} className="mx-2 flex items-center gap-3 rounded-full border border-rule px-5 py-2.5">
                <span
                  aria-hidden
                  className="block h-5 w-5 bg-ink"
                  style={{
                    mask: `url(/logos/${l.slug}.svg) center / contain no-repeat`,
                    WebkitMask: `url(/logos/${l.slug}.svg) center / contain no-repeat`,
                  }}
                />
                <span className="whitespace-nowrap text-sm font-medium">{l.name}</span>
              </li>
            ))}
          </ul>
        </Marquee>
      </div>
    </section>
  );
}
