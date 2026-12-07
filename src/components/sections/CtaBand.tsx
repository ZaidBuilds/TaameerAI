import { site, whatsappLink } from "@/config/site";
import PillButton from "@/components/ui/PillButton";

/** Repeats the primary CTA and WhatsApp path at section breaks. */
export default function CtaBand({ line }: { line: string }) {
  const wa = whatsappLink();
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-6 md:px-8">
      <div
        data-reveal
        className="flex flex-wrap items-center justify-between gap-6 rounded-[24px] bg-surface px-6 py-7 md:px-10"
      >
        <p className="max-w-[28ch] text-xl font-semibold tracking-tight md:text-2xl">{line}</p>
        <div className="flex flex-wrap gap-3">
          <PillButton href={wa ?? "/whatsapp"} tone="ghost">
            WhatsApp
          </PillButton>
          <PillButton href={site.bookHref} tone="dark">
            {site.cta}
          </PillButton>
        </div>
      </div>
    </div>
  );
}
