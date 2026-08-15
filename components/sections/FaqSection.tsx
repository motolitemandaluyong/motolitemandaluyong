import { ChevronDown } from "lucide-react";
import { SectionHead } from "@/components/ui/Section";
import { faqs } from "@/data/faqs";

/**
 * Server Component. Native <details>/<summary> — interactive with zero
 * JavaScript, and every answer is in the HTML for search engines.
 *
 * This copy is the same source as the FAQPage JSON-LD in SchemaMarkup, which
 * satisfies Google's requirement that structured data match visible content.
 */
export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 border-b border-line bg-canvas-alt py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead title="Common questions" />

        <div className="mt-8">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              id={`faq-${faq.id}`}
              className="group border-b border-line"
            >
              <summary className="tap-target flex cursor-pointer items-center justify-between gap-4 py-4">
                <h3 className="font-heading text-[0.9375rem] font-semibold text-ink">
                  {faq.question}
                </h3>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-ink-mute transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="pb-4 text-sm leading-relaxed text-ink-soft">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
