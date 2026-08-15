import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * Two variants, three sizes. That covers every action on the page.
 * `primary` is the red call action; `secondary` is a plain outlined control.
 */
export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

interface StyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const BASE =
  "tap-target inline-flex items-center justify-center gap-2 rounded-xl font-heading font-semibold transition-colors";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-red text-white hover:bg-red-hover",
  secondary: "border border-line bg-canvas text-ink hover:border-ink-mute",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-5 py-3 text-[0.9375rem]",
  lg: "px-6 py-3.5 text-base",
};

export function buttonStyles({
  variant = "primary",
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

type ButtonProps = StyleOptions &
  Omit<ComponentPropsWithoutRef<"button">, "className"> & {
    children: ReactNode;
  };

export function Button({
  variant,
  size,
  fullWidth,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...rest}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = StyleOptions &
  Omit<ComponentPropsWithoutRef<"a">, "className"> & {
    href: string;
    children: ReactNode;
  };

/** Anchor styled as a button — used for every `tel:` trigger. */
export function ButtonLink({
  variant,
  size,
  fullWidth,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      className={buttonStyles({ variant, size, fullWidth, className })}
      {...rest}
    >
      {children}
    </a>
  );
}
