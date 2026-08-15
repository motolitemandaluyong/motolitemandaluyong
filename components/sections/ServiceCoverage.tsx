import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Section";
import { BUSINESS, coverageZones, nearbyAreas } from "@/data/business";

/**
 * Server Component. A plain list answering the only question that matters:
 * do you reach me, and how soon.
 */
export function ServiceCoverage() {
  return (
    <section
      id="coverage"
      className="scroll-mt-24 border-b border-line bg-canvas py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead
          title="Where we go"
          lede="Dispatched from Barangka Drive. Typical arrival times below, traffic depending."
        />

        <dl className="mt-8">
          {coverageZones.map((zone) => (
            <div
              key={zone.name}
              className="flex items-baseline justify-between gap-4 border-b border-line py-3"
            >
              <dt className="font-heading text-[0.9375rem] font-semibold text-ink">
                {zone.name}
              </dt>
              <dd className="shrink-0 text-sm text-ink-soft">
                {zone.eta} minutes
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 text-sm leading-relaxed text-ink-soft">
          <span className="font-semibold text-ink">Also serving: </span>
          {nearbyAreas.join(", ")}.
        </p>

        <ButtonLink
          href={BUSINESS.phoneHref}
          variant="secondary"
          size="md"
          className="mt-6 w-full sm:w-auto"
          aria-label={`Call ${BUSINESS.phoneDisplay} to check if we reach you`}
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden />
          Check my location
        </ButtonLink>
      </div>
    </section>
  );
}
