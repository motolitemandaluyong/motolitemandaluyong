import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, FULL_ADDRESS } from "@/data/business";

/** Server Component. Name, address, hours, phone. Nothing else. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark py-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-heading text-lg font-bold">{BUSINESS.name}</p>
        <p className="mt-1 text-sm text-white/60">{BUSINESS.outlet}</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <p className="flex items-start gap-2.5 text-sm">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden />
            <span className="text-white/80">{FULL_ADDRESS}</span>
          </p>

          <p className="flex items-start gap-2.5 text-sm">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden />
            <span className="text-white/80">{BUSINESS.hoursLong}</span>
          </p>

          <div className="flex flex-col gap-2.5 text-sm">
            <a
              href={BUSINESS.phoneHref}
              className="tap-target flex items-center gap-2.5 font-heading font-semibold hover:text-white/70"
              aria-label={`Call ${BUSINESS.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 shrink-0 text-white/50" aria-hidden />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.viberHref}
              className="tap-target flex items-center gap-2.5 text-white/80 hover:text-white"
            >
              <MessageCircle
                className="h-4 w-4 shrink-0 text-white/50"
                aria-hidden
              />
              Viber
            </a>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target flex items-center gap-2.5 text-white/80 hover:text-white"
            >
              <MessageCircle
                className="h-4 w-4 shrink-0 text-white/50"
                aria-hidden
              />
              WhatsApp
            </a>
          </div>
        </div>

        <p className="mt-10 border-t border-white/12 pt-6 text-xs leading-relaxed text-white/45">
          © {year} {BUSINESS.name} — {BUSINESS.outlet}. Motolite is a trademark
          of Oriental &amp; Motolite Marketing Corporation. Prices and stock
          subject to change.
        </p>
      </div>
    </footer>
  );
}
