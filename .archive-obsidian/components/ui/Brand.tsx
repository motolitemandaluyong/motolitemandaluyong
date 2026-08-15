import { cn } from "@/utils/cn";

/**
 * PLACEHOLDER BRAND ASSET — authored, not official.
 *
 * No official Motolite logo file was supplied with this project, and the real
 * emblem must not be recreated from memory. This is a typographic lettermark in
 * the page's own voice: a battery-terminal glyph plus the wordmark.
 *
 * Replace with the official asset from the Motolite brand kit (drop the SVG in
 * /public and swap the markup below). Keep the terminal glyph only if the brand
 * team approves it.
 */
export function MotoliteWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      {/* Battery terminal glyph: post + polarity */}
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 shrink-0"
        role="img"
        aria-label="Motolite"
      >
        <rect
          x="1"
          y="6"
          width="30"
          height="20"
          rx="3"
          className="fill-crimson"
        />
        {/* Positive terminal */}
        <rect x="7" y="2.5" width="6" height="4" rx="1" fill="#0b0c10" />
        {/* Negative terminal */}
        <rect x="19" y="2.5" width="6" height="4" rx="1" fill="#0b0c10" />
        {/* Polarity marks */}
        <path
          d="M10 13v6M7 16h6"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M19 16h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-[0.08em] text-ink-bright uppercase">
          Motolite
        </span>
        <span className="readout mt-0.5 text-ink-dim">Mandaluyong</span>
      </span>
    </span>
  );
}

/**
 * Machined metal badge for the authorized-dealer claim. Brushed-metal gradient
 * with a hairline edge and real cast shadow — not a flat pill.
 */
export function AuthorizedBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md px-2.5 py-1.5",
        "bg-gradient-to-b from-white/[0.14] via-white/[0.05] to-transparent",
        "border border-white/12 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.9)]",
        className
      )}
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" aria-hidden>
        <path
          d="M6 0.5l1.6 1.2 2-0.1.6 1.9 1.6 1.2-1 1.7.3 2-1.9.6-1.2 1.6L6 11.5l-2 .1-1.2-1.6-1.9-.6.3-2-1-1.7 1.6-1.2.6-1.9 2 .1z"
          className="fill-gold"
        />
        <path
          d="M3.6 6.1l1.5 1.5 3-3.2"
          stroke="#0b0c10"
          strokeWidth="1.3"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="readout text-gold">FGR Barangka Authorized 24/7</span>
    </span>
  );
}
