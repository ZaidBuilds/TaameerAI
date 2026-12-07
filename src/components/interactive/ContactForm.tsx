/**
 * Static Netlify Form: rendered into the exported HTML so Netlify detects it at deploy.
 * Works without JS. Needs "Form detection" enabled in the Netlify site settings.
 */
const field =
  "mt-2 block w-full min-h-12 border border-ink bg-sheet px-4 py-3 text-base outline-none focus-visible:border-orange focus-visible:ring-2 focus-visible:ring-orange";

export default function ContactForm() {
  return (
    <form
      name="contact"
      method="POST"
      action="/thank-you"
      data-netlify="true"
      netlify-honeypot="company-website"
      className="grid gap-6 border border-ink bg-sheet p-6 md:p-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Leave this empty: <input name="company-website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <label className="block font-semibold">
        Your name
        <input className={field} type="text" name="name" autoComplete="name" required />
      </label>
      <label className="block font-semibold">
        Business name
        <input className={field} type="text" name="business" autoComplete="organization" required />
      </label>
      <label className="block font-semibold">
        Phone or WhatsApp
        <input className={field} type="tel" name="phone" autoComplete="tel" inputMode="tel" required />
      </label>
      <label className="block font-semibold">
        When do you want to fix this?
        <select className={field} name="timeline" defaultValue="This week">
          <option value="This week">This week</option>
          <option value="Next 1-3 months">Next 1–3 months</option>
          <option value="Exploring">Just exploring</option>
        </select>
      </label>
      <label className="block font-semibold">
        What&apos;s slowing your business down?
        <textarea className={`${field} min-h-32`} name="message" rows={4} required />
      </label>

      <button
        type="submit"
        className="inline-flex min-h-13 items-center justify-center bg-orange px-7 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5 active:translate-y-0"
      >
        Send. We reply within 5 minutes.
      </button>
      <p className="text-sm text-graphite">
        We only use these details to reply and prepare your audit. See our <a href="/privacy" className="underline underline-offset-4">privacy policy</a>.
      </p>
    </form>
  );
}
