// ─────────────────────────────────────────────────────────────────────────────
// Motolite Mandaluyong — Battery Catalog Type Definitions
// Domain: JIS / DIN / BCI battery sizing for Philippine automotive market
// ─────────────────────────────────────────────────────────────────────────────

/** Motolite product series */
export type BatterySeries = "Gold" | "Excel" | "Enduro" | "Champion";

/** Vehicle fuel/power type */
export type FuelType = "Gasoline" | "Diesel" | "Hybrid" | "Electric";

/** Vehicle category */
export type VehicleCategory = "Sedan" | "SUV" | "Pickup" | "Hatchback" | "MPV" | "Motorcycle";

/** Battery sizing standard */
export type SizingStandard = "JIS" | "DIN" | "BCI";

/**
 * Core battery product model.
 * Each entry represents a specific SKU available at FGR Barangka Outlet.
 */
export interface BatteryModel {
  /** Unique identifier (e.g., "gold-ns40zl") */
  id: string;
  /** Display name (e.g., "Motolite Gold NS40ZL") */
  name: string;
  /** Product series */
  series: BatterySeries;
  /** Warranty duration in months */
  warrantyMonths: 12 | 15 | 24;
  /** Base retail price in PHP */
  basePrice: number;
  /** Trade-in rebate amount in PHP (old battery exchange) */
  tradeInRebate: number;
  /** Cold Cranking Amps */
  cca: number;
  /** Ampere-Hour capacity */
  ah: number;
  /** Size code per JIS/DIN/BCI standard (e.g., "NS40ZL", "DIN55", "24L") */
  sizeCode: string;
  /** Sizing standard used */
  standard: SizingStandard;
  /** Voltage (typically 12V for cars, 12V for motorcycles) */
  voltage: 6 | 12;
  /** Suitable vehicle categories */
  categories: VehicleCategory[];
}

/**
 * Vehicle-to-battery fitment mapping.
 * Links a specific vehicle make/model/year range to recommended battery sizes.
 */
export interface VehicleFitment {
  /** Vehicle manufacturer (e.g., "Toyota") */
  make: string;
  /** Vehicle model (e.g., "Vios") */
  model: string;
  /** Model year range [start, end]. Use current year for still-in-production. */
  yearRange: [number, number];
  /** Fuel/power type */
  fuelType: FuelType;
  /** Vehicle category */
  category: VehicleCategory;
  /** Recommended OEM-equivalent battery size code */
  recommendedSize: string;
  /** Optional upgrade size code for better performance */
  upgradeSize?: string;
}

/**
 * Result object returned by battery lookup functions.
 */
export interface BatteryLookupResult {
  /** Vehicle fitment that matched the query */
  fitment: VehicleFitment;
  /** Recommended battery options (matching recommendedSize) */
  recommended: BatteryModel[];
  /** Upgrade battery options (matching upgradeSize, if any) */
  upgrades: BatteryModel[];
}

/**
 * Trade-in calculation result.
 */
export interface TradeInResult {
  /** Original base price in PHP */
  basePrice: number;
  /** Trade-in rebate applied in PHP */
  rebate: number;
  /** Final price after trade-in in PHP */
  finalPrice: number;
}

/**
 * Marketing-level summary of a Motolite product series.
 * Drives the ProductLineupGrid cards.
 */
export interface SeriesInfo {
  series: BatterySeries;
  /** Display label (e.g., "Motolite Gold") */
  label: string;
  /** Headline warranty for the automotive range */
  warrantyMonths: 12 | 15 | 24;
  /** Short positioning line */
  tagline: string;
  /** Who this series is for */
  bestFor: string;
  /** Feature bullets rendered on the card */
  highlights: string[];
  /** Lowest automotive price in the series (PHP) */
  startingPrice: number;
  /** Largest trade-in rebate available in the series (PHP) */
  maxTradeIn: number;
  /** Tier illumination color used across cards and badges */
  accent: "gold" | "cobalt" | "ruby";
  /** Flags the conversion-focused "most popular" card */
  isFeatured?: boolean;
}

/**
 * A dispatch coverage area served by the outlet.
 */
export interface CoverageZone {
  name: string;
  /** Optional supporting detail (landmark or dispatch note) */
  note?: string;
  /** Highlights fastest-response zones */
  isPriority?: boolean;
  /**
   * Typical arrival window in minutes, e.g. "15–20".
   * INFERRED placeholder — must be replaced with real dispatch telemetry.
   */
  eta?: string;
}
