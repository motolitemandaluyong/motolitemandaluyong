import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/**
 * One heading treatment for the whole page: a heading, optionally one line of
 * supporting copy. No kicker above it, no decoration around it.
 */
export function SectionHead({
  title,
  lede,
  className,
}: {
  title: ReactNode;
  lede?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h2 className="font-heading text-[clamp(1.5rem,3.6vw,2.125rem)] leading-tight font-bold tracking-[-0.015em] text-balance text-ink">
        {title}
      </h2>
      {lede ? (
        <p className="max-w-[62ch] text-base leading-relaxed text-ink-soft">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
