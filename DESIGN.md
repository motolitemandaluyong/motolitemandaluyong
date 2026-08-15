# Design System — Plain Service Sheet

<!-- Recorded from the built implementation. Seed 7591d38e, revised: simplify. -->

The page is a calm, plain service sheet. A stranded driver should find the phone
number without thinking, and the business owner should be able to read every word
and price at a glance. Nothing decorative earns space here — but nothing a driver
or owner needs was removed either.

Authoritative tokens: `app/globals.css` (Tailwind v4 `@theme`).
Business facts: `data/business.ts` — never hardcode contact details in a component.

---

## 1. Color — neutrals plus one accent

| Token | Value | Use |
|---|---|---|
| `canvas` | `#FFFFFF` | Page ground |
| `canvas-alt` | `#F7F8FA` | Alternating sections (How it works, Prices, FAQ) |
| `line` | `#E4E7EC` | Every border and divider, always 1px |
| `ink` | `#17181B` | Headings and body — 17.6:1 |
| `ink-soft` | `#55606E` | Secondary text — 6.6:1 |
| `ink-mute` | `#6E7885` | Labels and fine print — 4.8:1 |
| `red` / `red-hover` | `#D91F2B` / `#B31721` | **The only accent.** Every action. 5.0:1 on white both ways |
| `dark` | `#17181B` | Footer and nothing else |

Two functional accents, used only where they carry meaning:

| Token | Value | Rule |
|---|---|---|
| `green` | `#16A34A` | Open-now dot **fill only** — 3.3:1, never text |
| `green-text` | `#15803D` | The same status as text — 5.0:1 |
| `gold` | `#F5A623` | Warranty **marker dot only** — 2.0:1 on white, never text |

That last pair is the rule worth keeping: a saturated brand color that works as a
shape does not automatically work as type. Check before using a fill color on text.

---

## 2. Typography — two faces, four sizes

| Role | Face | Use |
|---|---|---|
| `font-heading` | Montserrat 600/700 | Headings, prices, buttons, labels |
| `font-sans` | Inter | Body copy |

- h1 `clamp(2rem, 5.6vw, 3.5rem)`, h2 `clamp(1.5rem, 3.6vw, 2.125rem)`,
  body `1rem`–`1.125rem`, small `0.875rem`. That is the whole scale.
- `text-balance` on headings; body measures capped at `54–62ch`.
- No kicker or eyebrow above any heading.
- All text is left-aligned. No centered blocks.

---

## 3. Surfaces and depth

One border (`1px solid line`), one radius (`rounded-xl` / `rounded-2xl`), one
shadow (`--shadow-card`, used only on the featured price card and the finder
result). No glass, no blur, no gradients, no glows.

Cards are used only where content is genuinely a discrete unit — the three price
options and a finder result. Everything else is spacing and hairline rules:
the hero facts, the coverage list, and the steps are plain text in a grid.

---

## 4. Motion — one animation

`--animate-live`: a soft expanding ring on the open-now dot, satisfying the
design system's pulsing-status requirement. Nothing else animates except CSS
color transitions on hover and the native `<details>` chevron rotation.

`prefers-reduced-motion` neutralizes animation and transitions globally.

---

## 5. Components

- `ui/Button.tsx` — two variants (`primary` red, `secondary` outlined), three
  sizes. `ButtonLink` covers every `tel:` trigger and renders on the server.
- `ui/Brand.tsx` — `MotoliteWordmark` (⚠️ **authored placeholder**, swap for the
  official asset) and `LiveDot`.
- `ui/Section.tsx` — `SectionHead`: heading plus one optional line.
- Accordions are native `<details>`/`<summary>`: interactive with zero JS and
  readable by crawlers.

Every interactive target is ≥48px via `.tap-target`.

---

## 6. Architecture

- Every section is a React Server Component. **`BatteryFinder` is the only
  component that ships JavaScript**, because it is the only one that needs state.
- The mobile call bar is server-rendered and always visible; it no longer watches
  scroll position.
- Dependencies: `next`, `react`, `react-dom`, `lucide-react`, `clsx`,
  `tailwind-merge`. No animation library.
- Strict TypeScript, no `any`. JSON-LD values are typed `unknown`.

---

## 7. Page order

Hero → How it works → Find your battery size → Prices → Where we go → Questions
→ Footer. One primary action throughout: call `tel:09212861591`.

---

## 8. Honesty conventions

Synthetic figures stay labeled where a visitor could mistake them for verified
data: "Typical arrival times below, traffic depending" and "Prices are indicative
and depend on your battery size." See `PRODUCT.md` → Evidence on Hand for the
full list of numbers that need replacing with real ones.

---

## 9. What was removed, and why

The previous build was a dark high-tech console (obsidian carbon, radar sweep,
gauge readouts, glass panels, 3D tilt, animated beams, four fonts, per-tier
cobalt/ruby/gold accents). It is archived in `.archive-obsidian/`.

Removed because it put craft between the driver and the phone number: four
typefaces became two, seven accent colors became one plus two markers, the
animation library was dropped, four client components became one, and the
instrument-panel diagnostic proof became three sentences of plain language under
"How it works". No feature was lost — the finder, the trade-in pricing, the
coverage times, the diagnostic promise, the FAQs, and the full SEO and
structured-data layer are all still here.
