import { Check, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Section";
import { seriesLineup } from "@/data/batteries";
import { BUSINESS } from "@/data/business";
import { formatPrice } from "@/utils/calculator";
import { cn } from "@/utils/cn";

/**
 * Server Component. Three options, priced plainly. The recommended one is
 * marked with a red border and label — no glow, no tilt, no per-tier colors.
 */
export function ProductLineupGrid() {
  return (
    <section
      id="prices"
      className="scroll-mt-24 border-b border-line bg-canvas-alt py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          title="Prices"
          lede="Delivery, installation, and testing are included. The big number is what you pay after we take your old battery."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {seriesLineup.map((tier) => {
            const tradeInPrice = tier.startingPrice - tier.maxTradeIn;

            return (
              <div
                key={tier.series}
                className={cn(
                  "flex flex-col rounded-2xl border bg-canvas p-6",
                  tier.isFeatured
                    ? "border-red shadow-card"
                    : "border-line"
                )}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-bold text-ink">
                    {tier.label}
                  </h3>
                  {tier.isFeatured ? (
                    <span className="rounded-full bg-red px-2.5 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 font-heading text-4xl font-bold tracking-[-0.02em] text-ink">
                  {formatPrice(tradeInPrice)}
                </p>
                <p className="mt-1.5 text-sm text-ink-soft">
                  with trade-in · was {formatPrice(tier.startingPrice)}
                </p>

                <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-gold"
                    aria-hidden
                  />
                  {tier.warrantyMonths}-month warranty
                </p>

                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  {tier.bestFor}
                </p>

                <ul className="mt-4 flex flex-col gap-2">
                  {/* Warranty is already stated above; don't repeat it here. */}
                  {tier.highlights
                    .filter((h) => !h.toLowerCase().includes("warranty"))
                    .slice(0, 3)
                    .map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-ink-soft"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-green"
                        aria-hidden
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex-1" />

                <ButtonLink
                  href={BUSINESS.phoneHref}
                  variant={tier.isFeatured ? "primary" : "secondary"}
                  size="md"
                  fullWidth
                  aria-label={`Call ${BUSINESS.phoneDisplay} to order ${tier.label}`}
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden />
                  Call to order
                </ButtonLink>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-ink-mute">
          Prices are indicative and depend on your battery size. Call{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-semibold text-red underline underline-offset-4"
          >
            {BUSINESS.phoneDisplay}
          </a>{" "}
          for an exact quote.
        </p>
      </div>
    </section>
  );
}
