import { ChevronDown, PhoneCall } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Instrument";
import { BUSINESS } from "@/data/business";
import { faqs } from "@/data/faqs";

/**
 * Server Component. Native <details>/<summary> accordion — fully interactive
 * with zero client JavaScript, and every answer sits in the initial HTML where
 * crawlers read it.
 *
 * This copy is the same source as the FAQPage JSON-LD in SchemaMarkup, which
 * satisfies Google's requirement that structured data match visible content.
 */
export function FaqSection() {
  return (
    <section
      id="faq"
      className="graticule relative scroll-mt-28 border-b border-white/8 bg-carbon py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="reveal">
          <SectionHead
            title="Asked from the roadside."
            lede="Response times, trade-in deductions, and warranty claims — answered before you dial."
            meta={[`${faqs.length} answers`, "Updated for 2026"]}
          />
        </div>

        <div className="reveal">
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/9 bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_24px_60px_-20px_rgba(0,0,0,0.9)]">
            {faqs.map((faq) => (
              <details
                key={faq.id}
                id={`faq-${faq.id}`}
                className="group border-b border-white/6 last:border-0 open:bg-white/[0.02]"
              >
                <summary className="tap-target flex cursor-pointer items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]">
                  <h3 className="font-heading text-sm font-bold text-ink-bright sm:text-[0.9375rem]">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-gold transition-transform duration-300 ease-[var(--ease-instrument)] group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-ink">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        <div className="reveal">
          <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-crimson/30 bg-crimson/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-xl leading-tight font-bold text-ink-bright uppercase">
                Still stuck on the road?
              </p>
              <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink">
                Skip the reading. Describe your location and vehicle and we will
                quote the battery, price, and arrival time in under a minute.
              </p>
            </div>
            <ButtonLink
              href={BUSINESS.phoneHref}
              className="w-full shrink-0 sm:w-auto"
              aria-label={`Call dispatch at ${BUSINESS.phoneDisplay}`}
            >
              <PhoneCall className="h-4 w-4" aria-hidden />
              Call {BUSINESS.phoneDisplay}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
