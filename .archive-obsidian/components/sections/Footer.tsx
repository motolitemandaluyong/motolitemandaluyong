import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { AuthorizedBadge, MotoliteWordmark } from "@/components/ui/Brand";
import { RadarPip } from "@/components/ui/Instrument";
import { BUSINESS, FULL_ADDRESS, coverageZones } from "@/data/business";

const QUICK_LINKS: { href: string; label: string }[] = [
  { href: "#finder", label: "Battery finder" },
  { href: "#bench", label: "Diagnostics" },
  { href: "#lineup", label: "Product lineup" },
  { href: "#coverage", label: "Dispatch coverage" },
  { href: "#faq", label: "Emergency FAQs" },
];

/** Server Component. Closing block carrying the complete name/address/phone. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-carbon">
      {/* Gold hairline seam */}
      <div
        aria-hidden
        className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Identity */}
          <div className="sm:col-span-2 lg:col-span-1">
            <MotoliteWordmark />
            <AuthorizedBadge className="mt-4" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-dim">
              Authorized Motolite dealer delivering and installing car and
              motorcycle batteries across Mandaluyong City, around the clock.
            </p>
            <p className="mt-4 flex items-center gap-2">
              <RadarPip />
              <span className="readout text-status-lit">Dispatch open now</span>
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="readout text-ink-faint">Contact</h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="tap-target flex items-center gap-2.5 font-heading font-bold text-ink-bright transition-colors hover:text-gold"
                  aria-label={`Call ${BUSINESS.phoneDisplay}`}
                >
                  <Phone className="h-4 w-4 shrink-0 text-crimson" aria-hidden />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.viberHref}
                  className="tap-target flex items-center gap-2.5 text-ink-dim transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  Viber chat
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-target flex items-center gap-2.5 text-ink-dim transition-colors hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Location & hours */}
          <div>
            <h2 className="readout text-ink-faint">Visit the outlet</h2>
            <address className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-ink-dim not-italic">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>{FULL_ADDRESS}</span>
            </address>
            <div className="mt-4 flex items-start gap-2.5 text-sm">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <div>
                <p className="font-heading font-bold text-ink-bright">
                  {BUSINESS.hoursShort}
                </p>
                <p className="mt-0.5 text-ink-dim">{BUSINESS.hoursLong}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="readout text-ink-faint">On this page</h2>
            <ul className="mt-4 flex flex-col gap-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ink-dim transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-ink-faint">
              Serving {coverageZones.map((zone) => zone.name).join(", ")}, and
              nearby Metro Manila areas.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/8 pt-6">
          <p className="text-xs leading-relaxed text-ink-faint">
            © {year} {BUSINESS.name} — {BUSINESS.outlet}. Motolite is a
            trademark of Oriental &amp; Motolite Marketing Corporation. Prices
            and stock subject to change without notice.
          </p>
        </div>
      </div>
    </footer>
  );
}
