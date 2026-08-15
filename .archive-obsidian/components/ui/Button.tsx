import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/utils/cn";

export type ButtonVariant =
  | "dispatch" // Crimson, metallic sweep — the primary call action
  | "gold" // Gold tier action
  | "bezel" // Machined dark panel — secondary
  | "wire"; // Hairline outline — tertiary

export type ButtonSize = "sm" | "md" | "lg";

interface StyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

/**
 * Controls read as machined instrument switches: hairline edge, inner top
 * light, real cast shadow with offset and blur (never a flat colored halo).
 */
const BASE =
  "group/btn relative isolate inline-flex tap-target items-center justify-center gap-2 overflow-hidden rounded-lg font-heading font-bold tracking-wide transition-[transform,box-shadow,background-color] duration-200 ease-[var(--ease-instrument)] active:translate-y-px disabled:pointer-events-none disabled:opacity-45";

const VARIANTS: Record<ButtonVariant, string> = {
  dispatch: cn(
    "bg-crimson text-white",
    "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_10px_28px_-8px_rgba(217,31,43,0.75),0_2px_6px_-1px_rgba(0,0,0,0.7)]",
    "hover:bg-crimson-hover hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_16px_38px_-10px_rgba(217,31,43,0.9),0_2px_8px_-1px_rgba(0,0,0,0.8)]"
  ),
  gold: cn(
    "bg-gold text-carbon",
    "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_10px_28px_-8px_rgba(255,184,0,0.55),0_2px_6px_-1px_rgba(0,0,0,0.7)]",
    "hover:bg-gold-deep"
  ),
  bezel: cn(
    "bg-bezel text-ink-bright border border-white/10",
    "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_8px_20px_-8px_rgba(0,0,0,0.9)]",
    "hover:border-white/20 hover:bg-slate-raised"
  ),
  wire: "border border-white/14 text-ink-bright hover:border-gold/60 hover:text-gold",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-4 py-3 text-sm",
  lg: "px-6 py-3.5 text-[0.9375rem]",
};

export function buttonStyles({
  variant = "dispatch",
  size = "lg",
  fullWidth = false,
  className,
}: StyleOptions = {}): string {
  return cn(
    BASE,
    VARIANTS[variant],
    SIZES[size],
    fullWidth && "w-full",
    className
  );
}

/**
 * Metallic highlight that crosses the control face — idle loop plus an
 * immediate pass on hover. Pure CSS, so buttons stay Server Components.
 */
function MetalSweep() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
    >
      <span className="absolute inset-y-0 -left-1/3 w-1/3 animate-metal-sweep bg-gradient-to-r from-transparent via-white/35 to-transparent" />
    </span>
  );
}

type ButtonProps = StyleOptions &
  Omit<ComponentPropsWithoutRef<"button">, "className"> & {
    children: ReactNode;
    /** Metallic sweep — on by default for the dispatch variant */
    sweep?: boolean;
  };

export function Button({
  variant = "dispatch",
  size,
  fullWidth,
  className,
  children,
  sweep,
  type = "button",
  ...rest
}: ButtonProps) {
  const showSweep = sweep ?? variant === "dispatch";
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...rest}
    >
      {showSweep ? <MetalSweep /> : null}
      {children}
    </button>
  );
}

type ButtonLinkProps = StyleOptions &
  Omit<ComponentPropsWithoutRef<"a">, "className"> & {
    href: string;
    children: ReactNode;
    sweep?: boolean;
  };

/** Anchor styled as an instrument control — used for every `tel:` trigger. */
export function ButtonLink({
  variant = "dispatch",
  size,
  fullWidth,
  className,
  children,
  sweep,
  ...rest
}: ButtonLinkProps) {
  const showSweep = sweep ?? variant === "dispatch";
  return (
    <a
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...rest}
    >
      {showSweep ? <MetalSweep /> : null}
      {children}
    </a>
  );
}
