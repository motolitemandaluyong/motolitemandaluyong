"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Client leaf. Ambient dual spotlights behind the hero — crimson and warm gold
 * — that drift toward the pointer.
 *
 * Written against CSS custom properties and driven by a single rAF frame, so
 * pointer movement never triggers a React render. Under
 * prefers-reduced-motion the lights render at their resting position and the
 * listener is never attached.
 */
export function SpotlightBackdrop() {
  const hostRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const targetRef = useRef({ x: 0.5, y: 0.35 });
  const currentRef = useRef({ x: 0.5, y: 0.35 });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const host = hostRef.current;
    if (!host) return;

    // Skip on touch-primary devices: there is no hovering pointer to follow.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    function handlePointerMove(event: PointerEvent): void {
      const rect = host!.getBoundingClientRect();
      targetRef.current = {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
      };
    }

    function tick(): void {
      const current = currentRef.current;
      const target = targetRef.current;
      // Critically damped follow — the lights lag the pointer like real optics.
      current.x += (target.x - current.x) * 0.055;
      current.y += (target.y - current.y) * 0.055;
      host!.style.setProperty("--spot-x", `${(current.x * 100).toFixed(2)}%`);
      host!.style.setProperty("--spot-y", `${(current.y * 100).toFixed(2)}%`);
      frameRef.current = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    frameRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, [prefersReduced]);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "35%",
        } as React.CSSProperties
      }
    >
      {/* Etched bench graticule, faded out toward the bottom */}
      <div className="graticule absolute inset-0 [mask-image:radial-gradient(120%_90%_at_50%_0%,#000_25%,transparent_80%)]" />

      {/* Crimson key light, tracking the pointer */}
      <div
        className="absolute h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[100px] will-change-transform"
        style={{
          left: "var(--spot-x)",
          top: "var(--spot-y)",
          background:
            "radial-gradient(circle, rgba(217,31,43,0.5) 0%, rgba(217,31,43,0.14) 45%, transparent 72%)",
        }}
      />

      {/* Warm gold fill light, anchored and counter-weighted */}
      <div
        className="absolute -right-40 -bottom-52 h-[38rem] w-[38rem] rounded-full opacity-60 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,184,0,0.32) 0%, rgba(255,184,0,0.08) 48%, transparent 74%)",
        }}
      />

      {/* Cold cobalt rim from the top edge, separating the header from the hero */}
      <div
        className="absolute -top-56 left-1/4 h-[30rem] w-[30rem] rounded-full opacity-45 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.35) 0%, transparent 70%)",
        }}
      />

      {/* Vignette so the headline always keeps its contrast floor */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_20%,transparent_35%,rgba(11,12,16,0.72)_100%)]" />
    </div>
  );
}
