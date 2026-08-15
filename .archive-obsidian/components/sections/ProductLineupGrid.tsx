import { Check, PhoneCall, ShieldCheck } from "lucide-react";
import { TiltPanel, type TiltTone } from "@/components/features/TiltPanel";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/Instrument";
import { seriesLineup } from "@/data/batteries";
import { BUSINESS } from "@/data/business";
import { formatPrice } from "@/utils/calculator";
import { cn } from "@/utils/cn";

/** Per-tier surface treatment. Each tier owns its own illumination. */
const TIER: Record<
  TiltTone,
  {
    edge: string;
    text: string;
    fill: string;
    wash: string;
    button: "gold" | "dispatch" | "bezel";
  }
> = {
  gold: {
    edge: "border-gold/35 hover:border-gold/60",
    text: "text-gold",
    fill: "bg-gold",
    wash: "from-gold/[0.10]",
    button: "gold",
  },
  cobalt: {
    edge: "border-cobalt/40 hover:border-cobalt/65",
    text: "text-cobalt-lit",
    fill: "bg-cobalt",
    wash: "from-cobalt/[0.12]",
    button: "bezel",
  },
  ruby: {
    edge: "border-crimson/40 hover:border-crimson/65",
    text: "text-crimson-lit",
    fill: "bg-crimson",
    wash: "from-crimson/[0.10]",
    button: "bezel",
  },
  neutral: {
    edge: "border-white/10",
    text: "text-ink",
    fill: "bg-white/20",
    wash: "from-white/[0.04]",
    button: "bezel",
  },
};

/**
 * Server Component. Three-tier price ladder as machined panels, each carrying
 * its tier's illumination. The featured Gold panel is deliberately taller and
 * denser than its siblings rather than a third identical card.
 *
 * TiltPanel is the only client boundary — all card content stays server HTML.
 */
export function ProductLineupGrid() {
  return (
    <section
      id="lineup"
      className="relative scroll-mt-28 border-b border-white/8 bg-slate-raised py-16 sm:py-24"
    >
      {/* Tier light wash across the section floor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(255,184,0,0.07),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal">
          <SectionHead
            title="Three batteries. One price you actually pay."
            lede="Every figure below already includes free delivery, installation, and the diagnostic check. The large number is what you pay after we take your old battery in trade."
            meta={["Gold · 24 months", "Excel · 24 months", "Enduro · 15 months"]}
            className="max-w-3xl"
          />
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {seriesLineup.map((tier, index) => {
            const skin = TIER[tier.accent];
            const tradeInPrice = tier.startingPrice - tier.maxTradeIn;

            return (
              <div
                key={tier.series}
                className={cn(
                  "reveal h-full",
                  // Featured panel breaks the uniform grid rhythm
                  tier.isFeatured && "lg:-mt-4 lg:mb-4"
                )}
                style={
                  { "--rise-delay": `${index * 80}ms` } as React.CSSProperties
                }
              >
                <TiltPanel tone={tier.accent} className="h-full">
                  <article
                    className={cn(
                      "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white/[0.03] backdrop-blur-xl transition-colors duration-300",
                      "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_28px_64px_-24px_rgba(0,0,0,0.95)]",
                      skin.edge
                    )}
                  >
                    {/* Tier wash from the panel head */}
                    <div
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b to-transparent",
                        skin.wash
                      )}
                    />

                    {/* Head: name + warranty stamp */}
                    <div className="relative flex items-start justify-between gap-3 border-b border-white/8 px-6 py-5">
                      <div>
                        <h3 className="font-display text-2xl leading-none font-bold tracking-[-0.01em] text-ink-bright uppercase">
                          {tier.label}
                        </h3>
                        <p className={cn("mt-2 text-sm font-medium", skin.text)}>
                          {tier.tagline}
                        </p>
                      </div>

                      <span
                        className={cn(
                          "flex shrink-0 flex-col items-center rounded-md border px-2.5 py-1.5",
                          skin.edge
                        )}
                      >
                        <ShieldCheck
                          className={cn("h-3.5 w-3.5", skin.text)}
                          aria-hidden
                        />
                        <span
                          className={cn(
                            "font-readout mt-1 text-[0.625rem] font-semibold",
                            skin.text
                          )}
                        >
                          {tier.warrantyMonths}MO
                        </span>
                      </span>
                    </div>

                    {/* Price ladder */}
                    <div className="relative px-6 py-6">
                      <p className="readout text-ink-dim">You pay with trade-in</p>
                      <p className="mt-1.5 flex items-baseline gap-2">
                        <span className="font-display text-[3.25rem] leading-none font-bold tracking-[-0.03em] text-ink-bright tabular-nums">
                          {formatPrice(tradeInPrice)}
                        </span>
                      </p>
                      <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-sm text-ink-dim">
                        <span className="line-through decoration-crimson/60">
                          {formatPrice(tier.startingPrice)}
                        </span>
                        <span>without trade-in</span>
                        <span className={cn("font-semibold", skin.text)}>
                          — save {formatPrice(tier.maxTradeIn)}
                        </span>
                      </p>
                    </div>

                    {/* Fit + features */}
                    <div className="relative flex flex-1 flex-col border-t border-white/8 px-6 py-5">
                      <p className="readout text-ink-dim">Best for</p>
                      <p className="mt-1.5 text-sm text-ink">{tier.bestFor}</p>

                      <ul className="mt-5 flex flex-col gap-2.5">
                        {tier.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2.5 text-sm text-ink"
                          >
                            <Check
                              className={cn(
                                "mt-0.5 h-4 w-4 shrink-0",
                                skin.text
                              )}
                              aria-hidden
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex-1" />

                      <ButtonLink
                        href={BUSINESS.phoneHref}
                        variant={skin.button}
                        fullWidth
                        sweep={tier.isFeatured}
                        aria-label={`Call ${BUSINESS.phoneDisplay} to order ${tier.label}`}
                      >
                        <PhoneCall className="h-4 w-4" aria-hidden />
                        Order {tier.series}
                      </ButtonLink>
                    </div>
                  </article>
                </TiltPanel>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-ink-faint">
          Indicative starting prices; the exact figure depends on your battery
          size. Call{" "}
          <a
            href={BUSINESS.phoneHref}
            className="font-semibold text-gold underline underline-offset-4"
          >
            {BUSINESS.phoneDisplay}
          </a>{" "}
          for a quote on your vehicle.
        </p>
      </div>
    </section>
  );
}
