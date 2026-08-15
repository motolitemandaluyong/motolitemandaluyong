import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS } from "@/data/business";

/**
 * Server Component — no JavaScript at all.
 *
 * The previous version watched scroll position to slide itself in. It is simply
 * always visible on phones now: one fewer moving part, and the number is
 * reachable from the very first pixel instead of after 260px of scrolling.
 */
export function MobileCallBar() {
  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-line bg-canvas p-3 md:hidden">
      <a
        href={BUSINESS.phoneHref}
        className="tap-target flex flex-[2] items-center justify-center gap-2 rounded-xl bg-red font-heading font-semibold text-white"
        aria-label={`Call ${BUSINESS.phoneDisplay} now`}
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden />
        Call {BUSINESS.phoneDisplay}
      </a>

      <a
        href={BUSINESS.viberHref}
        className="tap-target flex flex-1 items-center justify-center gap-2 rounded-xl border border-line font-heading font-semibold text-ink"
        aria-label="Message us on Viber"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
        Chat
      </a>
    </div>
  );
}
