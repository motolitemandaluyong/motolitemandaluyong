import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Instrument panel: glass over carbon with a machined bezel. Glass is used
 * where a real bezel belongs — enclosing readouts and controls — not sprinkled
 * as decoration.
 */
export function Panel({
  className,
  children,
  tone = "neutral",
  style,
}: {
  className?: string;
  children: ReactNode;
  /** Tier illumination on the panel edge */
  tone?: "neutral" | "gold" | "cobalt" | "ruby";
  style?: React.CSSProperties;
}) {
  const EDGE: Record<string, string> = {
    neutral: "border-white/9",
    gold: "border-gold/35",
    cobalt: "border-cobalt/45",
    ruby: "border-crimson/40",
  };

  return (
    <div
      style={style}
      className={cn(
        "relative rounded-2xl border bg-white/[0.03] backdrop-blur-xl",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_24px_60px_-20px_rgba(0,0,0,0.9)]",
        EDGE[tone],
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Live dispatch pip: a green pulse with an expanding radar ring.
 * Pure CSS — no client component required.
 */
export function RadarPip({ className }: { className?: string }) {
  return (
    <span
      className={cn("relative flex h-2.5 w-2.5 shrink-0", className)}
      aria-hidden
    >
      <span className="absolute inset-0 animate-radar-ring rounded-full bg-status-lit" />
      <span className="absolute inset-0 animate-radar-ring rounded-full bg-status-lit [animation-delay:1.4s]" />
      <span className="relative h-2.5 w-2.5 animate-pip rounded-full bg-status-lit" />
    </span>
  );
}

/**
 * Radar dial: rotating phosphor sweep over range rings.
 * Pure CSS conic-gradient rotation, so this stays a Server Component.
 */
export function RadarDial({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative aspect-square w-full overflow-hidden", className)}
      aria-hidden
    >
      {/* Range rings */}
      {[100, 72, 44, 18].map((size) => (
        <span
          key={size}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-status-green/20"
          style={{ width: `${size}%`, height: `${size}%` }}
        />
      ))}
      {/* Crosshair */}
      <span className="absolute top-1/2 left-0 h-px w-full bg-status-green/15" />
      <span className="absolute top-0 left-1/2 h-full w-px bg-status-green/15" />
      {/* Sweep */}
      <span
        className="absolute inset-0 animate-radar-sweep rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(74,222,128,0) 0deg, rgba(74,222,128,0) 300deg, rgba(74,222,128,0.28) 352deg, rgba(74,222,128,0.55) 360deg)",
        }}
      />
      {/* Centre */}
      <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-status-lit" />
    </div>
  );
}

/** Hairline division rule, as on an instrument face. */
export function HairRule({ className }: { className?: string }) {
  return (
    <div
      className={cn("h-px w-full bg-gradient-to-r from-white/12 to-transparent", className)}
      aria-hidden
    />
  );
}

/**
 * Section head. No kicker or eyebrow above the heading — the heading carries
 * its own weight, and any measurement labels sit in the caption row beneath it.
 */
export function SectionHead({
  title,
  lede,
  meta,
  align = "left",
  className,
}: {
  title: ReactNode;
  lede?: string;
  /** Caption row rendered under the heading */
  meta?: string[];
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      <h2 className="font-display text-[clamp(1.75rem,4.8vw,3.25rem)] leading-[0.98] font-bold tracking-[-0.02em] text-balance text-ink-bright uppercase">
        {title}
      </h2>

      {lede ? (
        <p
          className={cn(
            "text-base leading-relaxed text-ink",
            align === "center" ? "max-w-[62ch]" : "max-w-[65ch]"
          )}
        >
          {lede}
        </p>
      ) : null}

      {meta && meta.length > 0 ? (
        <div
          className={cn(
            "flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/8 pt-3",
            align === "center" ? "justify-center" : "",
            "w-full"
          )}
        >
          {meta.map((item) => (
            <span key={item} className="readout text-ink-faint">
              {item}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
