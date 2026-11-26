import { site } from "@/config/site";
import WhatsAppButton from "./WhatsAppButton";

/** Repeats the primary CTA and WhatsApp path at section breaks. */
export default function CtaBand({ line }: { line: string }) {
  return (
    <div className="mx-auto max-w-[1400px] px-5 md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-6 border-y border-ink py-6">
        <p className="text-xl font-semibold tracking-tight md:text-2xl">{line}</p>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton label="WhatsApp" />
          <a
            href="#book"
            className="inline-flex min-h-12 items-center bg-orange px-6 font-semibold text-[#15171a] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {site.cta}
          </a>
        </div>
      </div>
    </div>
  );
}
