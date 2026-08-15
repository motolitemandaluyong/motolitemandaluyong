# Design System — "Diagnostic Bench"

<!-- Recorded from the built implementation, not from intention. Seed 7591d38e. -->

The world: a stranded driver's call is an **electrical diagnosis**, not a product
purchase. The page is the dispatcher's instrument bench — obsidian carbon under
an etched graticule, machined bezels, phosphor readouts, a radar sweep, and gauge
meters. It refuses the dark-SaaS hero with a four-stat grid and a row of
identical icon cards.

Authoritative token source: `app/globals.css` (Tailwind v4 `@theme`).
Business facts: `data/business.ts`. Never hardcode contact details in a component.

---

## 1. Color

### Canvas
| Token | Value | Use |
|---|---|---|
| `carbon` | `#0B0C10` | Page ground, header, hero, finder, bench, FAQ |
| `slate-raised` | `#12141D` | Alternating section ground (lineup, coverage) |
| `bezel` | `#191D29` | Control faces, secondary buttons |

Section rhythm alternates `carbon` → `slate-raised` so bands separate without rules.

### Ink — explicit values, never `white/40`
| Token | Value | Contrast on carbon | Use |
|---|---|---|---|
| `ink-bright` | `#F5F7FB` | 17.5:1 | Headings, key figures |
| `ink` | `#C9CFDB` | 11.2:1 | Body copy |
| `ink-dim` | `#949CAD` | 6.3:1 | Secondary, labels |
| `ink-faint` | `#6D7488` | 3.6:1 | **Large text and decorative only** — never body |

Opacity-based text (`text-white/60`) is banned: it makes contrast unauditable.

### Brand and tiers
| Token | Value | Meaning |
|---|---|---|
| `crimson` / `crimson-hover` | `#D91F2B` / `#B31721` | Dispatch actions, Enduro tier, failure states |
| `crimson-lit` | `#FF5A63` | Crimson **as text** on carbon (raw crimson fails body contrast) |
| `gold` / `gold-deep` | `#FFB800` / `#F5A623` | Gold tier, warranty, measurements, focus ring |
| `cobalt` | `#2563EB` | Excel tier — fills and edges only |
| `cobalt-lit` | `#7CB0FF` | Excel **as text** (raw cobalt is ~3:1 on carbon) |
| `status-green` | `#16A34A` | Meter fills, pass states |
| `status-lit` | `#4ADE80` | Live-dispatch text and pips |

Rule: saturated brand colors fill shapes; their `-lit` variants carry text.

---

## 2. Typography

Four faces, all via `next/font/google` with size-adjusted fallbacks (CLS = 0).

| Role | Face | Weights | Use |
|---|---|---|---|
| `font-display` | Oswald | 500/600/700 | Headlines, prices, size codes. Condensed caps, `tracking-[-0.02em]`–`[-0.03em]` |
| `font-heading` | Montserrat | 600/700/800 | Card titles, labels, button text |
| `font-sans` | Inter | variable | Body copy |
| `font-readout` | Martian Mono | 400/600 | **Measurements only** — CCA, Ah, voltages, ETAs, coordinates, size codes |

Martian Mono is licensed as measurement, not as a "technical" costume: it appears
where a real instrument prints a number.

- Display scale is always clamped: `clamp(1.75rem, 6.6vw, 4.25rem)` (h1),
  `clamp(1.75rem, 4.8vw, 3.25rem)` (h2). Ceiling stays under the 6rem floor.
- `text-balance` on all display headings prevents orphans.
- Body measure capped at `56–65ch`.
- `.readout` utility = Martian Mono, `0.625rem`, `0.16em` tracking, uppercase.
- **No kicker or eyebrow above any heading.** Measurement labels go in the
  caption row *beneath* the heading (`SectionHead`'s `meta` prop).

---

## 3. Materials

Four repeatable surfaces. Do not invent a fifth.

1. **Graticule** (`.graticule`, `.graticule-fine`) — 56px / 14px two-axis
   hairlines at 4.5–5% white. This is the bench surface, licensed because the
   world is genuinely a measurement instrument. Usually radially masked.
2. **Bezel panel** (`Panel`, `.bezel`) — `bg-white/[0.03]` + `backdrop-blur-xl`,
   1px hairline edge, `inset 0 1px 0 rgba(255,255,255,0.07)` top light, and a
   real cast shadow `0 24px 60px -20px rgba(0,0,0,0.9)`. Glass is a bezel
   enclosing readouts, never decoration.
3. **Tier illumination** — panel edge and pointer-tracked radial glow in the
   tier's color (`TiltPanel`).
4. **Ambient spotlights** — crimson key light tracking the pointer, gold fill,
   cobalt rim, all inside `overflow-hidden` with a contrast-protecting vignette.

Every shadow carries offset **and** blur. A zero-offset colored halo is never a
depth system; glows are always paired with a real cast shadow.

---

## 4. Motion

**CSS owns entrance motion; JS owns interaction.** This is a hard boundary: the
hero must never depend on hydration to become readable, and the LCP headline is
never rendered at `opacity: 0`.

| Mechanism | Where | Notes |
|---|---|---|
| `.rise` + `--rise-delay` | Hero stagger | 0.45s, delays 60→260ms. h1 is deliberately **unanimated** |
| `.reveal` | Section entrances | `animation-timeline: view()` inside `@supports`; unsupported browsers show content outright |
| `animate-radar-sweep` / `-ring` / `-pip` | Live dispatch | Conic-gradient rotation + expanding rings, pure CSS |
| `animate-metal-sweep` | Dispatch buttons | Skewed highlight crossing the control face |
| `animate-beam-flow` | Fitment connector | Charge travelling vehicle → size code |
| `animate-trace` | Load-test traces | Phosphor `stroke-dashoffset` |
| `motion/react` | `TiltPanel`, `BatteryFinder`, `MobileStickyCTA`, `SpotlightBackdrop` | Pointer springs, height/step transitions, scroll reveal |

Easing: `--ease-instrument` = `cubic-bezier(0.16, 1, 0.3, 1)`.

Reduced motion is honored twice: a global CSS rule neutralizes animation, and
every `motion/react` component reads `useReducedMotion()` and drops transforms.
Pointer tracking also no-ops on touch-primary devices.

---

## 5. Component language

- **Controls** (`ui/Button.tsx`): `dispatch` (crimson, metallic sweep — the call
  action), `gold`, `bezel`, `wire`. All ≥48px via `.tap-target`. `ButtonLink`
  covers every `tel:` trigger and renders in Server Components.
- **Instruments** (`ui/Instrument.tsx`): `Panel`, `RadarPip`, `RadarDial`,
  `HairRule`, `SectionHead`.
- **Brand** (`ui/Brand.tsx`): `MotoliteWordmark` (⚠️ **authored placeholder** —
  swap for the official asset), `AuthorizedBadge` (brushed-metal dealer badge).
- Cards are not the page structure. The hero value props are a hairline-divided
  instrument strip; the lineup's featured panel is taller and denser than its
  siblings rather than a third identical card.
- Accordions use native `<details>`/`<summary>` — interactive with zero JS and
  crawler-readable.

---

## 6. Architecture rules

- Sections are React Server Components. Client JS is confined to four leaves:
  `SpotlightBackdrop`, `TiltPanel`, `BatteryFinder`, `MobileStickyCTA`.
- Client wrappers receive server-rendered `children`; they add transforms, never
  content.
- Grid children that hold display type need `min-w-0`, or the headline's
  min-content width widens the layout past a phone viewport.
- Every phone link resolves to `tel:09212861591`, sourced from `BUSINESS.phoneHref`.
- Strict TypeScript, no `any`. JSON-LD values are typed `unknown`, not `any`.

---

## 7. Honesty conventions

Synthetic figures are labeled in the UI wherever a visitor could mistake them for
verified data: "Estimated windows, traffic dependent", "Sample tester readouts,
shown for illustration", "Indicative starting prices". See `PRODUCT.md` →
Evidence on Hand for the full replacement list. Warranty months, prices, and ETAs
are claims — they must not be invented further.
