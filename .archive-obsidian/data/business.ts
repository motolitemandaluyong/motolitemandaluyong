// ─────────────────────────────────────────────────────────────────────────────
// Motolite Mandaluyong (FGR Barangka Outlet) — Business Ground Truths
// Single source of truth. Never hardcode contact details inside components.
// ─────────────────────────────────────────────────────────────────────────────

import type { CoverageZone } from "@/types/battery";

export const BUSINESS = {
  name: "Motolite Mandaluyong",
  outlet: "FGR Barangka Outlet",
  street: "488D Barangka Drive",
  barangay: "Barangay Malamig",
  city: "Mandaluyong City",
  region: "Metro Manila",
  /** Human-readable hotline for display */
  phoneDisplay: "0921 286 1591",
  /** Actionable tel: protocol link — required format per design system */
  phoneHref: "tel:09212861591",
  /** E.164 format for messaging deep links */
  phoneE164: "+639212861591",
  viberHref: "viber://chat?number=%2B639212861591",
  whatsappHref: "https://wa.me/639212861591",
  hoursShort: "Open 24/7",
  hoursLong: "24 Hours / 7 Days a Week — including holidays",
} as const;

/** Full one-line address string */
export const FULL_ADDRESS = `${BUSINESS.street}, ${BUSINESS.barangay}, ${BUSINESS.city}, ${BUSINESS.region}`;

/**
 * Canonical production origin, used for metadataBase, canonical URLs,
 * sitemap entries, and JSON-LD @id values.
 * Override per environment with NEXT_PUBLIC_SITE_URL (no trailing slash).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://motolitemandaluyong.com"
).replace(/\/+$/, "");

/** Outlet geo coordinates — Barangka Drive, Mandaluyong City */
export const GEO = {
  latitude: 14.5744,
  longitude: 121.0422,
} as const;

/** Postal code for Mandaluyong City */
export const POSTAL_CODE = "1550";

/** Indicative price band for local business schema */
export const PRICE_RANGE = "₱850 - ₱9,500";

/**
 * Primary dispatch zones inside Mandaluyong City.
 * ETA windows are INFERRED placeholders pending real dispatch data.
 */
export const coverageZones: CoverageZone[] = [
  {
    name: "Barangka",
    note: "Home base — fastest dispatch",
    isPriority: true,
    eta: "15–20",
  },
  {
    name: "Malamig",
    note: "Home barangay",
    isPriority: true,
    eta: "15–20",
  },
  { name: "Boni Avenue", note: "Full corridor coverage", eta: "20–30" },
  { name: "Highway Hills", note: "EDSA-side access", eta: "20–30" },
  { name: "Pioneer", note: "Pioneer St. & Reliance", eta: "25–35" },
  { name: "Shaw Boulevard", note: "Shaw & Ortigas approach", eta: "25–35" },
  { name: "Wack-Wack", note: "Greenhills & village access", eta: "25–40" },
];

/** Nearby areas served outside Mandaluyong proper */
export const nearbyAreas: string[] = [
  "Plainview",
  "Addition Hills",
  "Kalentong",
  "San Juan",
  "Ortigas Center",
  "Makati (Guadalupe)",
  "Quezon City (Cubao)",
  "Pasig (Kapitolyo)",
];

/** Dispatch value propositions surfaced in the hero */
export const valueProps: { title: string; description: string }[] = [
  {
    title: "Free on-site delivery",
    description:
      "We drive to your car anywhere in Mandaluyong. No towing, no delivery fee.",
  },
  {
    title: "Computerized diagnostic check",
    description:
      "Free load, alternator, and charging-system test before we swap anything.",
  },
  {
    title: "Trade-in savings",
    description:
      "Surrender your old battery and cut up to ₱1,500 off the sticker price.",
  },
];
