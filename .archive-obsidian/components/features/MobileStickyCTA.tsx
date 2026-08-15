"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { MessageCircle, PhoneCall, X } from "lucide-react";
import { BUSINESS } from "@/data/business";

/** Scroll distance before the bar arrives, so it never covers the hero CTA. */
const REVEAL_OFFSET_PX = 260;

/**
 * Client leaf. Fixed dispatch bar below the md breakpoint (<768px), split into
 * a crimson call action and a dark chat action.
 *
 * Reveal is driven by motion's scroll observer rather than a React state update
 * per scroll event. `tel:09212861591` stays one tap away for the whole page.
 */
export function MobileStickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { scrollY } = useScroll();
  const prefersReduced = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldReveal = latest > REVEAL_OFFSET_PX;
    setIsVisible(shouldReveal);
    // Never leave the chat sheet open off-screen where it could hold focus.
    if (!shouldReveal && isChatOpen) setIsChatOpen(false);
  });

  const spring = prefersReduced
    ? { duration: 0 }
    : ({ type: "spring", stiffness: 260, damping: 28 } as const);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="dispatch-bar"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={spring}
          className="safe-bottom fixed inset-x-0 bottom-0 z-50 md:hidden"
        >
          {/* Chat sheet */}
          <AnimatePresence initial={false}>
            {isChatOpen ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
                }
                className="mx-3 overflow-hidden rounded-t-2xl border border-b-0 border-white/10 bg-slate-raised"
              >
                <div className="flex items-center justify-between px-4 pt-3">
                  <p className="readout text-ink-faint">Message dispatch</p>
                  <button
                    type="button"
                    onClick={() => setIsChatOpen(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-ink-dim hover:text-ink-bright"
                    aria-label="Close chat options"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </div>
                <div className="flex gap-2 p-3">
                  <a
                    href={BUSINESS.viberHref}
                    className="tap-target flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#7360F2] px-3 font-heading text-sm font-bold text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    Viber
                  </a>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-target flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 font-heading text-sm font-bold text-carbon"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Split action bar */}
          <div className="flex gap-2 border-t border-white/10 bg-carbon/95 p-3 backdrop-blur-xl">
            <a
              href={BUSINESS.phoneHref}
              className="tap-target relative isolate flex flex-[1.7] flex-col items-center justify-center overflow-hidden rounded-lg bg-crimson px-3 py-2 leading-tight text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_10px_28px_-8px_rgba(217,31,43,0.8)] active:bg-crimson-hover"
              aria-label={`Call dispatch now at ${BUSINESS.phoneDisplay}`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
              >
                <span className="animate-metal-sweep absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              </span>
              <span className="flex items-center gap-1.5">
                <PhoneCall className="h-3.5 w-3.5" aria-hidden />
                <span className="readout">Call Dispatch</span>
              </span>
              <span className="font-display text-base font-bold tracking-wide">
                {BUSINESS.phoneDisplay}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setIsChatOpen((open) => !open)}
              className="tap-target flex flex-1 flex-col items-center justify-center rounded-lg border border-white/12 bg-bezel px-3 py-2 leading-tight text-ink-bright active:bg-slate-raised"
              aria-expanded={isChatOpen}
              aria-label="Show Viber and WhatsApp chat options"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              <span className="readout mt-1">Chat</span>
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
