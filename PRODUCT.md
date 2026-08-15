# Product

<!-- impeccable:product-schema 1 -->

> Provenance note: this record was written without an interview round. No
> structured question tool or decision page exists in this session's tool
> surface, so facts are drawn from `.kiro/steering/design_system.md`,
> `docs/prompts/*.md`, and the existing implementation. Every fact not traceable
> to those sources is marked **[INFERRED]** and needs owner confirmation.

## Platform

web

## Users

Primary user: a driver stranded in or near Mandaluyong City whose vehicle will
not start. They are standing beside the car, on mobile data, often at night or in
rain, with one hand free. They have not researched batteries and do not know
their battery's size code. Success for them is a human answering and a
technician arriving — not browsing a catalog.

Secondary user: a cost-comparing owner researching replacement ahead of failure
(battery is cranking slow, warranty is expiring). They compare price, warranty
length, and trade-in value before calling.

Third: motorcycle riders needing 12V MF-size replacements, a lower-ticket but
frequent job.

## Product Purpose

Motolite Mandaluyong (FGR Barangka Outlet) sells and installs genuine Motolite
car and motorcycle batteries, dispatching a technician to the customer's location
24/7. The site exists to convert an emergency search into a phone call. Success
is a tap on `tel:09212861591`; every other interaction is subordinate to it.

## Positioning

An authorized Motolite dealer that dispatches to the stranded vehicle around the
clock, tests the charging system before selling anything, and takes the old
battery in trade on the spot. The combination a neighboring shop cannot
truthfully copy: authorized Motolite stock, a fixed physical outlet on Barangka
Drive, genuine 24-hour dispatch, and on-site diagnosis before replacement.

## Operating Context

- Dispatch origin: 488D Barangka Drive, Barangay Malamig, Mandaluyong City,
  Metro Manila.
- Hotline: `0921 286 1591`, which must always render as `tel:09212861591`.
- Hours: open 24/7, including holidays.
- Coverage: Barangka, Malamig, Boni Avenue, Highway Hills, Pioneer, Shaw
  Boulevard, Wack-Wack, plus neighboring Metro Manila areas.
- The buying decision happens on a phone, outdoors, under time pressure, with
  the vehicle immobile. Screen glare and one-handed use are normal conditions.
- Battery fitment is expressed in JIS, DIN, and BCI size codes (NS40ZL, NS60,
  55D23L, 1SMF, 3SMF, 24L, DIN55/66/75, MF5L-B through MF12A-B). Customers do
  not know these codes; vehicle make and model is how they self-identify.

## Capabilities and Constraints

- Product range: Motolite Gold, Excel, and Enduro for cars; Gold and Enduro for
  motorcycles.
- Services: delivery, on-site installation, computerized load/alternator/charging
  diagnostic, jumpstart, old-battery trade-in and disposal.
- Warranty tiers as specified by the project brief: Gold 24 months, Excel 24
  months, Enduro 15 months, motorcycle SKUs 12 months. **Open decision:** the
  Excel figure came from `docs/prompts/frontend-specialist-prompt.md` and
  contradicts commonly published Motolite Excel terms. Owner must confirm before
  launch; warranty length is a legal claim.
- Technical constraints: Next.js 16 App Router, React Server Components by
  default with `'use client'` restricted to interactive leaves, TypeScript with
  no `any`, Tailwind CSS v4, fonts via `next/font/google`, zero layout shift,
  48px minimum touch targets.
- No booking, cart, payment, or account system exists. The site's only
  conversion mechanism is a phone call or chat deep link.

## Brand Commitments

- Names: "Motolite Mandaluyong" and "FGR Barangka Outlet". Motolite is a
  trademark of Oriental & Motolite Marketing Corporation; this outlet is an
  authorized dealer, not the brand owner.
- Design system tokens fixed by `.kiro/steering/design_system.md`: primary red
  `#D91F2B` (hover `#B31721`), accent gold `#F5A623`, dark surfaces `#121212` /
  `#1E1E1E`, status green `#16A34A`.
- Typography constraint: bold sans for headings (Montserrat/Oswald), readable
  sans for body (Inter).
- A pulsing live indicator for 24/7 dispatch status is a named requirement, not a
  decoration.
- Redesign brief (2026-08-15) pins an additional obsidian/high-tech palette
  extension: `#0B0C10`, `#12141D`, gold `#FFB800`, cobalt `#2563EB` for Excel,
  ruby `#D91F2B` for Enduro.

## Evidence on Hand

- Real and verifiable: outlet name, street address, hotline, 24/7 hours,
  coverage zone names, Motolite series names, and battery size codes.
- **[INFERRED] and currently synthetic — must be replaced with real figures
  before launch:** all peso prices and trade-in rebate amounts, the "average 30
  minute arrival" claim, per-zone arrival estimates, CCA and Ah values per SKU,
  and accepted payment methods (cash/GCash/Maya). These were authored as
  plausible placeholders to build the interface and are labeled as indicative in
  the UI.
- **Absent, must not be fabricated:** customer testimonials, review counts, star
  ratings, job volumes, years in operation, photographs of the outlet, staff, or
  vehicles, and the official Motolite logo file. No brand asset has been
  supplied; any wordmark currently rendered is typographic placeholder.
- Geo coordinates 14.5744, 121.0422 are an approximate Barangka Drive centroid
  from the steering doc, not a surveyed pin for 488D. **[INFERRED]**

## Product Principles

1. The phone call outranks everything. No section may push the hotline below
   reach, and no interaction may sit between a stranded driver and dialing.
2. Translate the customer's language into ours, never the reverse. They know
   "Vios"; we know "NS40ZL". The interface does that conversion for them.
3. Diagnose before selling. Saying "your battery is fine, it's the alternator"
   is a product feature and should read as one.
4. Price honestly and show the trade-in. The number after trade-in is the number
   the customer actually pays, so it is the number displayed.
5. Legibility under duress. Night, glare, rain, one thumb, and adrenaline are the
   design conditions.

## Accessibility & Inclusion

48px minimum touch targets, keyboard-reachable controls with visible focus,
`prefers-reduced-motion` honored for all motion, and text contrast that survives
outdoor daylight glare. Copy is English with Filipino comprehension assumed;
availableLanguage is declared as `en` and `fil`.
