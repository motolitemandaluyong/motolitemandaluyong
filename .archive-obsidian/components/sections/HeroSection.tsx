import { BatteryCharging, Gauge, PhoneCall, Search, Truck } from "lucide-react";
import { SpotlightBackdrop } from "@/components/features/SpotlightBackdrop";
import { ButtonLink } from "@/components/ui/Button";
import { Panel, RadarDial, RadarPip } from "@/components/ui/Instrument";
import { BUSINESS, coverageZones, valueProps } from "@/data/business";

const VALUE_ICONS = [Truck, Gauge, BatteryCharging] as const;

/**
 * Server Component — ships no JavaScript of its own.
 *
 * The thesis viewport: the headline states the emergency, the instrument strip
 * states what we do about it, and the dispatch console proves the service is
 * live right now. The primary call action sits above the fold at every
 * breakpoint.
 *
 * The h1 is deliberately unanimated so it paints on the first frame and stays
 * the LCP element; supporting elements stagger in around it. Entrances are CSS,
 * so nothing waits for hydration.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-white/8 bg-carbon"
    >
      <SpotlightBackdrop />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-20">
        {/* min-w-0 on both columns: without it the display headline's
            min-content width forces the grid wider than a phone viewport. */}
        <div className="grid items-start gap-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          {/* ── Statement column ──────────────────────────────────────── */}
          <div className="flex min-w-0 flex-col gap-6">
            <h1 className="font-display text-[clamp(1.75rem,6.6vw,4.25rem)] leading-[0.95] font-bold tracking-[-0.03em] text-balance text-ink-bright uppercase">
              Your battery is dead.
              <br />
              <span className="text-crimson">We are already moving.</span>
            </h1>

            <p
              className="rise max-w-[56ch] text-base leading-relaxed text-ink sm:text-lg"
              style={{ "--rise-delay": "60ms" } as React.CSSProperties}
            >
              Motolite {BUSINESS.outlet} dispatches a technician to your exact
              location in Mandaluyong — roadside, parking level, or driveway. We
              test the whole charging system before we sell you anything.
            </p>

            {/* Primary actions sit directly under the statement, above the fold */}
            <div
              className="rise flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ "--rise-delay": "110ms" } as React.CSSProperties}
            >
              <ButtonLink
                href={BUSINESS.phoneHref}
                size="lg"
                className="w-full sm:w-auto"
                aria-label={`Call dispatch now at ${BUSINESS.phoneDisplay}`}
              >
                <PhoneCall className="h-5 w-5 shrink-0" aria-hidden />
                <span className="truncate">
                  Call Dispatch · {BUSINESS.phoneDisplay}
                </span>
              </ButtonLink>

              <ButtonLink
                href="#finder"
                variant="wire"
                size="lg"
                sweep={false}
                className="w-full sm:w-auto"
              >
                <Search className="h-5 w-5 shrink-0" aria-hidden />
                Find my battery size
              </ButtonLink>
            </div>

            {/* Instrument strip: hairline-divided, not a row of cards */}
            <ul
              className="rise grid divide-y divide-white/8 border-y border-white/8 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
              style={{ "--rise-delay": "160ms" } as React.CSSProperties}
            >
              {valueProps.map((prop, index) => {
                const Icon = VALUE_ICONS[index] ?? Truck;
                return (
                  <li
                    key={prop.title}
                    className="flex min-w-0 flex-col gap-1.5 py-3.5 sm:px-4 sm:first:pl-0 sm:last:pr-0"
                  >
                    <Icon className="h-4.5 w-4.5 text-gold" aria-hidden />
                    <p className="font-heading text-sm font-bold text-ink-bright">
                      {prop.title}
                    </p>
                    <p className="text-xs leading-relaxed text-ink-dim">
                      {prop.description}
                    </p>
                  </li>
                );
              })}
            </ul>

            <p
              className="rise readout text-ink-faint"
              style={{ "--rise-delay": "210ms" } as React.CSSProperties}
            >
              Free delivery + installation · Trade-in accepted · Open 24/7
            </p>
          </div>

          {/* ── Dispatch console ──────────────────────────────────────── */}
          <Panel
            className="rise min-w-0 overflow-hidden"
            style={{ "--rise-delay": "260ms" } as React.CSSProperties}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/8 px-5 py-3">
              <span className="flex items-center gap-2">
                <RadarPip />
                <span className="readout text-status-lit">
                  Dispatch console · Live
                </span>
              </span>
              <span className="readout hidden text-ink-faint sm:inline">
                14.5744°N 121.0422°E
              </span>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:gap-6">
              <div className="relative mx-auto w-32 shrink-0 sm:w-36">
                <RadarDial className="graticule-fine rounded-full border border-white/8" />
                <p className="readout mt-2 text-center text-ink-faint">
                  15 km radius
                </p>
              </div>

              <div className="min-w-0">
                <p className="readout mb-3 text-ink-dim">
                  Typical arrival by zone
                </p>
                <dl className="flex flex-col">
                  {coverageZones.slice(0, 5).map((zone) => (
                    <div
                      key={zone.name}
                      className="flex items-baseline justify-between gap-3 border-b border-white/6 py-2 last:border-0"
                    >
                      <dt className="truncate font-heading text-sm font-semibold text-ink-bright">
                        {zone.name}
                      </dt>
                      <dd className="font-readout shrink-0 text-sm font-semibold text-gold tabular-nums">
                        {zone.eta}
                        <span className="ml-1 text-[0.625rem] text-ink-faint">
                          MIN
                        </span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Honest footing: these are estimates, not telemetry */}
            <p className="border-t border-white/8 px-5 py-3 text-xs leading-relaxed text-ink-faint">
              Estimated windows, traffic dependent. Call for a live ETA on your
              exact location.
            </p>
          </Panel>
        </div>
      </div>
    </section>
  );
}
