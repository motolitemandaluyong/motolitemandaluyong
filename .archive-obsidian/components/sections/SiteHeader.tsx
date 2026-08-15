import { MapPin, PhoneCall } from "lucide-react";
import { AuthorizedBadge, MotoliteWordmark } from "@/components/ui/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { RadarPip } from "@/components/ui/Instrument";
import { BUSINESS } from "@/data/business";

const NAV: { href: string; label: string }[] = [
  { href: "#finder", label: "Battery finder" },
  { href: "#bench", label: "Diagnostics" },
  { href: "#lineup", label: "Lineup" },
  { href: "#coverage", label: "Coverage" },
];

/**
 * Server Component. Two-deck header: a live status rail, then the identity bar.
 * The status rail is the only place the "dispatch active" claim appears above
 * the headline, so it reads as instrumentation rather than as a kicker.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40">
      {/* Deck 1 — live status rail */}
      <div className="border-b border-white/8 bg-carbon/97 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <p className="flex items-center gap-2.5">
            <RadarPip />
            <span className="readout text-status-lit">
              24/7 Mandaluyong Dispatch Active
            </span>
          </p>

          <span className="hidden items-center gap-1.5 sm:flex">
            <MapPin className="h-3 w-3 shrink-0 text-gold" aria-hidden />
            <span className="readout text-ink-faint">
              {BUSINESS.street} · Open Now
            </span>
          </span>
        </div>
      </div>

      {/* Deck 2 — identity + primary action */}
      <div className="border-b border-white/8 bg-carbon/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3"
            aria-label={`${BUSINESS.name} home`}
          >
            <MotoliteWordmark />
          </a>

          <AuthorizedBadge className="hidden lg:inline-flex" />

          <nav
            className="ml-auto hidden items-center gap-6 md:flex"
            aria-label="Page sections"
          >
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="readout text-ink-dim transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <ButtonLink
            href={BUSINESS.phoneHref}
            size="sm"
            className="ml-auto md:ml-0"
            aria-label={`Call dispatch at ${BUSINESS.phoneDisplay}`}
          >
            <PhoneCall className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
