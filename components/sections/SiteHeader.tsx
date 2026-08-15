import { Phone } from "lucide-react";
import { LiveDot, MotoliteWordmark } from "@/components/ui/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { BUSINESS } from "@/data/business";

/**
 * Server Component. One row: who we are, that we are open, and the number.
 * Sticky so the number is always reachable on desktop.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
        <a href="#top" aria-label={`${BUSINESS.name} home`}>
          <MotoliteWordmark />
        </a>

        <p className="ml-auto hidden items-center gap-2 text-sm font-medium text-ink-soft sm:flex">
          <LiveDot />
          Open now · 24/7
        </p>

        <ButtonLink
          href={BUSINESS.phoneHref}
          size="sm"
          className="ml-auto sm:ml-0"
          aria-label={`Call ${BUSINESS.phoneDisplay}`}
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden />
          <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
          <span className="sm:hidden">Call</span>
        </ButtonLink>
      </div>
    </header>
  );
}
