# Next.js App Router & TypeScript Engineering Standards

All agents working on this project must strictly comply with these Next.js App Router rules and architecture conventions.

---

## 1. Server vs. Client Component Boundaries (RSC Architecture)
- **Default to React Server Components (RSC):**
  - Keep route handlers (`app/**/route.ts`), layout wrappers (`app/layout.tsx`), page entries (`app/page.tsx`), and static sections (Hero copy, FAQs, Coverage lists, Structured Data) as **Server Components**.
  - Keep client bundle sizes minimal by rendering maximum HTML on the server.
- **Push `'use client'` to the Leaves:**
  - Never mark an entire page or large container as `'use client'`.
  - Only mark interactive leaf nodes that require React hooks (`useState`, `useEffect`), browser events, or window APIs (e.g., `BatteryFinder.tsx`, `MobileStickyCTA.tsx`, `WarrantyModal.tsx`).
- **Composition over Nesting Props:**
  - Pass Server Components as `children` into Client Component wrappers to preserve server rendering benefits.

---

## 2. Directory Structure & File Conventions
Organize the codebase under `src/` with clear separation of concerns:

src/
├── app/
│   ├── layout.tsx            # Root layout with Metadata API and next/font
│   ├── page.tsx              # Server Component composing page sections
│   ├── loading.tsx           # Instant Suspense fallback skeleton
│   ├── error.tsx             # Client error boundary ('use client')
│   ├── not-found.tsx         # Custom 404 page
│   ├── sitemap.ts            # Dynamic XML sitemap generator
│   └── robots.ts             # Robots.txt configuration
├── components/
│   ├── ui/                   # Reusable atomic UI primitives (Button, Badge, Card)
│   ├── sections/             # Domain page sections (Hero, Lineup, Coverage)
│   └── features/             # Interactive widgets (BatteryFinder, MobileCTA)
├── data/
│   └── batteries.ts          # Vehicle fitment and Motolite model datasets
├── types/
│   └── battery.ts            # Strict TypeScript interfaces
└── utils/
├── calculator.ts         # Pure functions for trade-in & sizing logic
└── cn.ts                 # clsx + tailwind-merge helper

---

## 3. SEO, Metadata & Core Web Vitals
- **Native Metadata API:**
  - Use `export const metadata: Metadata` in `app/layout.tsx` and `app/page.tsx`.
  - Include OpenGraph, Twitter cards, canonical URLs, and localized keywords for Mandaluyong roadside emergency assistance.
- **Schema.org / JSON-LD:**
  - Inject structured data (`AutoPartsStore`, `EmergencyService`) using a `<script type="application/ld+json">` tag directly inside Server Components.
- **Font & Asset Optimization:**
  - Load fonts exclusively via `next/font/google` (`Montserrat`/`Oswald` + `Inter`) to prevent layout shifts (CLS = 0).
  - Use `next/image` with explicit `width`, `height`, and `sizes` attributes. Pass `priority` to above-the-fold hero imagery.

---

## 4. TypeScript & Code Quality
- **Strict Typing:** No `any` types. Provide explicit types for all props, states, and utility function inputs/outputs.
- **Path Aliasing:** Use `@/components/...`, `@/data/...`, and `@/types/...` instead of relative parent imports (`../../`).
- **Tailwind Utility Merging:** Use `clsx` and `tailwind-merge` (`cn` helper) for dynamic class combinations.
- **Actionable Links:** Ensure all emergency hotlines strictly use standard `tel:09212861591` protocols.