"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/utils/cn";

/** Tier illumination colors, matching the product accents. */
const TIER_GLOW = {
  gold: "rgba(255,184,0,0.55)",
  cobalt: "rgba(37,99,235,0.6)",
  ruby: "rgba(217,31,43,0.6)",
  neutral: "rgba(255,255,255,0.28)",
} as const;

export type TiltTone = keyof typeof TIER_GLOW;

interface TiltPanelProps {
  children: ReactNode;
  tone?: TiltTone;
  className?: string;
  /** Maximum rotation in degrees at the panel corners */
  maxTilt?: number;
}

/**
 * Client leaf. 3D perspective tilt plus a border-illumination gradient that
 * follows the pointer — the product card behaves like a machined panel catching
 * bench light.
 *
 * Children arrive from Server Components, so card content stays server HTML.
 * Motion values drive CSS directly, so tracking the pointer causes no React
 * re-renders. Reduced motion returns a static panel with the same materials.
 */
export function TiltPanel({
  children,
  tone = "neutral",
  className,
  maxTilt = 6,
}: TiltPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Pointer position in panel space, for the illumination gradient.
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(0);

  // Springs keep the tilt from snapping.
  const rotateX = useSpring(0, { stiffness: 260, damping: 26 });
  const rotateY = useSpring(0, { stiffness: 260, damping: 26 });

  const illumination = useMotionTemplate`radial-gradient(340px circle at ${glowX}% ${glowY}%, ${TIER_GLOW[tone]}, transparent 68%)`;

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>): void {
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    glowX.set(px * 100);
    glowY.set(py * 100);

    if (!prefersReduced) {
      rotateY.set((px - 0.5) * maxTilt * 2);
      rotateX.set((0.5 - py) * maxTilt * 2);
    }
  }

  function handlePointerLeave(): void {
    rotateX.set(0);
    rotateY.set(0);
    glowY.set(0);
    glowX.set(50);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      }}
      className={cn("group/tilt relative h-full", className)}
    >
      {/* Illuminated edge: a gradient ring revealed on approach */}
      <motion.div
        aria-hidden
        style={{ background: illumination }}
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
