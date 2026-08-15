import { cn } from "@/utils/cn";

/**
 * PLACEHOLDER BRAND ASSET — authored, not official.
 *
 * No official Motolite logo file was supplied, and the real emblem must not be
 * recreated from memory. This is a plain lettermark: a battery glyph plus the
 * name. Replace with the official asset from the Motolite brand kit.
 */
export function MotoliteWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 24"
        className="h-6 w-8 shrink-0"
        role="img"
        aria-label="Motolite"
      >
        <rect x="1" y="4" width="30" height="19" rx="2.5" className="fill-red" />
        <rect x="7" y="1" width="6" height="3.5" rx="1" className="fill-red" />
        <rect x="19" y="1" width="6" height="3.5" rx="1" className="fill-red" />
        <path
          d="M10 11v5M7.5 13.5h5M19.5 13.5h5"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-tight">
        <span className="font-heading text-base font-bold text-ink">
          Motolite Mandaluyong
        </span>
        <span className="text-xs text-ink-mute">FGR Barangka Outlet</span>
      </span>
    </span>
  );
}

/** Live "open now" indicator. The one animated element on the page. */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-block h-2 w-2 shrink-0 animate-live rounded-full bg-green",
        className
      )}
      aria-hidden
    />
  );
}
