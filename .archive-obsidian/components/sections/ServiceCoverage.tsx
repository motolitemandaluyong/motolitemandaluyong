import { MapPin, Navigation, PhoneCall } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { RadarDial, RadarPip, SectionHead } from "@/components/ui/Instrument";
import { BUSINESS, coverageZones, nearbyAreas } from "@/data/business";
import { cn } from "@/utils/cn";

/**
 * Server Component. The dispatch board: every zone with its typical arrival
 * window, so the one question a stranded driver has — "do you reach me, and
 * how soon" — is answered without a phone call.
 */
export function ServiceCoverage() {
  return (
    <section
      id="coverage"
      className="relative scroll-mt-28 border-b border-white/8 bg-slate-raised py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal">
          <SectionHead
            title="Dispatched from Barangka Drive."
            lede="One outlet, one radius, no franchise hand-offs. These are the zones we run to and the windows we typically arrive in."
            meta={[`${coverageZones.length} primary zones`, "15 km radius", "24/7"]}
            className="max-w-3xl"
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
          {/* Zone board */}
          <div className="reveal">
            <div className="overflow-hidden rounded-2xl border border-white/9 bg-white/[0.03] backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_24px_60px_-20px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between gap-3 border-b border-white/8 px-5 py-3">
                <span className="readout text-ink-dim">Zone</span>
                <span className="readout text-ink-dim">Typical arrival</span>
              </div>

              <ul>
                {coverageZones.map((zone) => (
                  <li
                    key={zone.name}
                    className="flex items-center justify-between gap-4 border-b border-white/6 px-5 py-3.5 transition-colors last:border-0 hover:bg-white/[0.03]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <MapPin
                        className={cn(
                          "h-4 w-4 shrink-0",
                          zone.isPriority ? "text-status-lit" : "text-ink-faint"
                        )}
                        aria-hidden
                      />
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 font-heading text-sm font-bold text-ink-bright">
                          {zone.name}
                          {zone.isPriority ? (
                            <span className="readout text-status-lit">
                              Priority
                            </span>
                          ) : null}
                        </p>
                        {zone.note ? (
                          <p className="truncate text-xs text-ink-dim">
                            {zone.note}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <span className="font-readout shrink-0 text-sm font-semibold text-gold tabular-nums">
                      {zone.eta}
                      <span className="ml-1 text-[0.625rem] text-ink-faint">
                        MIN
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <p className="border-t border-white/8 px-5 py-3 text-xs text-ink-faint">
                Estimated windows, traffic dependent.
              </p>
            </div>
          </div>

          {/* Radius panel */}
          <div className="reveal" style={{ "--rise-delay": "100ms" } as React.CSSProperties}>
            <div className="flex flex-col gap-5 rounded-2xl border border-white/9 bg-white/[0.03] p-5 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_24px_60px_-20px_rgba(0,0,0,0.9)]">
              <div className="flex items-center gap-2">
                <RadarPip />
                <span className="readout text-status-lit">Dispatch radius</span>
              </div>

              <RadarDial className="graticule-fine rounded-full border border-white/8" />

              <div>
                <p className="flex items-center gap-2 font-heading text-sm font-bold text-ink-bright">
                  <Navigation className="h-4 w-4 text-gold" aria-hidden />
                  Also serving
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {nearbyAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded border border-white/10 px-2 py-1 text-xs font-medium text-ink-dim"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <ButtonLink
                href={BUSINESS.phoneHref}
                fullWidth
                aria-label={`Call dispatch at ${BUSINESS.phoneDisplay} to confirm coverage`}
              >
                <PhoneCall className="h-4 w-4" aria-hidden />
                Confirm my location
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
