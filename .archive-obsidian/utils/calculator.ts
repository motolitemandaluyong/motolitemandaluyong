// ─────────────────────────────────────────────────────────────────────────────
// Motolite Mandaluyong — Battery Lookup & Trade-In Calculator
// Utility functions for the battery selector UI and pricing engine.
// ─────────────────────────────────────────────────────────────────────────────

import type {
  BatteryModel,
  BatteryLookupResult,
  BatterySeries,
  TradeInResult,
  VehicleCategory,
  VehicleFitment,
} from "@/types/battery";
import { batteries, vehicleFitments } from "@/data/batteries";

// ═══════════════════════════════════════════════════════════════════════════════
// VEHICLE-BASED LOOKUP
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Find matching batteries for a given vehicle.
 * Performs case-insensitive partial matching on make and model.
 *
 * @param make - Vehicle manufacturer (e.g., "Toyota")
 * @param model - Vehicle model (e.g., "Vios")
 * @param year - Model year (e.g., 2023)
 * @returns Array of lookup results with recommended & upgrade options
 */
export function getBatteriesByVehicle(
  make: string,
  model: string,
  year?: number
): BatteryLookupResult[] {
  const normalizedMake = make.trim().toLowerCase();
  const normalizedModel = model.trim().toLowerCase();

  // Find matching fitments
  const matchingFitments = vehicleFitments.filter((fitment) => {
    const makeMatch = fitment.make.toLowerCase().includes(normalizedMake);
    const modelMatch = fitment.model.toLowerCase().includes(normalizedModel);
    const yearMatch =
      year === undefined ||
      (year >= fitment.yearRange[0] && year <= fitment.yearRange[1]);

    return makeMatch && modelMatch && yearMatch;
  });

  // Map fitments to full lookup results
  return matchingFitments.map((fitment) => {
    const recommended = batteries.filter(
      (b) => b.sizeCode === fitment.recommendedSize
    );
    const upgrades = fitment.upgradeSize
      ? batteries.filter((b) => b.sizeCode === fitment.upgradeSize)
      : [];

    return { fitment, recommended, upgrades };
  });
}

/**
 * Get all unique vehicle makes available in the fitment database.
 */
export function getAvailableMakes(): string[] {
  const makes = new Set(vehicleFitments.map((f) => f.make));
  return Array.from(makes).sort();
}

/**
 * Get all vehicle categories that actually have fitment entries.
 */
export function getAvailableCategories(): VehicleCategory[] {
  const order: VehicleCategory[] = [
    "Sedan",
    "SUV",
    "Hatchback",
    "MPV",
    "Pickup",
    "Motorcycle",
  ];
  const present = new Set(vehicleFitments.map((f) => f.category));
  return order.filter((c) => present.has(c));
}

/**
 * Get makes that offer vehicles in the given category.
 */
export function getMakesByCategory(category: VehicleCategory): string[] {
  const makes = new Set(
    vehicleFitments.filter((f) => f.category === category).map((f) => f.make)
  );
  return Array.from(makes).sort();
}

/**
 * Get models for a category + make pair.
 */
export function getModelsByCategoryAndMake(
  category: VehicleCategory,
  make: string
): string[] {
  const models = new Set(
    vehicleFitments
      .filter((f) => f.category === category && f.make === make)
      .map((f) => f.model)
  );
  return Array.from(models).sort();
}

/**
 * Resolve the full battery recommendation for an exact category/make/model
 * selection. Returns every matching year-range variant so the UI can render
 * generation-specific fitments (e.g., 2005-2015 vs 2016-2026 Fortuner).
 */
export function getFitmentResults(
  category: VehicleCategory,
  make: string,
  model: string
): BatteryLookupResult[] {
  return vehicleFitments
    .filter(
      (f) => f.category === category && f.make === make && f.model === model
    )
    .map((fitment) => ({
      fitment,
      recommended: batteries
        .filter((b) => b.sizeCode === fitment.recommendedSize)
        .sort((a, b) => b.basePrice - a.basePrice),
      upgrades: fitment.upgradeSize
        ? batteries
            .filter((b) => b.sizeCode === fitment.upgradeSize)
            .sort((a, b) => b.basePrice - a.basePrice)
        : [],
    }));
}

/**
 * Get all models for a given make.
 */
export function getModelsByMake(make: string): string[] {
  const normalizedMake = make.trim().toLowerCase();
  const models = new Set(
    vehicleFitments
      .filter((f) => f.make.toLowerCase() === normalizedMake)
      .map((f) => f.model)
  );
  return Array.from(models).sort();
}

/**
 * Get the year range for a specific make + model.
 * Returns the widest range across all fitment entries.
 */
export function getYearRange(
  make: string,
  model: string
): [number, number] | null {
  const normalizedMake = make.trim().toLowerCase();
  const normalizedModel = model.trim().toLowerCase();

  const matching = vehicleFitments.filter(
    (f) =>
      f.make.toLowerCase() === normalizedMake &&
      f.model.toLowerCase() === normalizedModel
  );

  if (matching.length === 0) return null;

  const minYear = Math.min(...matching.map((f) => f.yearRange[0]));
  const maxYear = Math.max(...matching.map((f) => f.yearRange[1]));

  return [minYear, maxYear];
}

// ═══════════════════════════════════════════════════════════════════════════════
// TRADE-IN CALCULATION
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Calculate the final price after trade-in rebate.
 * Trade-in applies when customer surrenders an old battery of the same size group.
 *
 * @param batteryId - The battery ID to calculate trade-in for
 * @returns TradeInResult or null if battery not found
 */
export function calculateTradeIn(batteryId: string): TradeInResult | null {
  const battery = batteries.find((b) => b.id === batteryId);
  if (!battery) return null;

  return {
    basePrice: battery.basePrice,
    rebate: battery.tradeInRebate,
    finalPrice: battery.basePrice - battery.tradeInRebate,
  };
}

/**
 * Calculate trade-in from a base price and size code.
 * Finds the highest rebate available for the given size.
 *
 * @param basePrice - The retail price in PHP
 * @param sizeCode - Battery size code (e.g., "NS40ZL")
 * @returns TradeInResult
 */
export function calculateTradeInBySize(
  basePrice: number,
  sizeCode: string
): TradeInResult {
  // Find the maximum rebate for this size code
  const matchingBatteries = batteries.filter((b) => b.sizeCode === sizeCode);
  const maxRebate =
    matchingBatteries.length > 0
      ? Math.max(...matchingBatteries.map((b) => b.tradeInRebate))
      : 0;

  return {
    basePrice,
    rebate: maxRebate,
    finalPrice: basePrice - maxRebate,
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// FILTER & SEARCH UTILITIES
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Filter batteries by minimum warranty duration.
 *
 * @param minMonths - Minimum warranty months (12, 15, or 24)
 * @returns Filtered array of batteries meeting the warranty threshold
 */
export function filterByWarranty(minMonths: number): BatteryModel[] {
  return batteries.filter((b) => b.warrantyMonths >= minMonths);
}

/**
 * Filter batteries by series.
 */
export function filterBySeries(series: BatterySeries): BatteryModel[] {
  return batteries.filter((b) => b.series === series);
}

/**
 * Filter batteries by vehicle category.
 */
export function filterByCategory(category: VehicleCategory): BatteryModel[] {
  return batteries.filter((b) => b.categories.includes(category));
}

/**
 * Filter batteries by size code.
 */
export function getBatteriesBySize(sizeCode: string): BatteryModel[] {
  return batteries.filter(
    (b) => b.sizeCode.toLowerCase() === sizeCode.trim().toLowerCase()
  );
}

/**
 * Get all unique size codes available in the catalog.
 */
export function getAvailableSizes(): string[] {
  const sizes = new Set(batteries.map((b) => b.sizeCode));
  return Array.from(sizes).sort();
}

/**
 * Get all fitments filtered by vehicle category.
 */
export function getFitmentsByCategory(
  category: VehicleCategory
): VehicleFitment[] {
  return vehicleFitments.filter((f) => f.category === category);
}

/**
 * Search batteries by text query (matches name, sizeCode, or series).
 */
export function searchBatteries(query: string): BatteryModel[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return batteries.filter(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      b.sizeCode.toLowerCase().includes(q) ||
      b.series.toLowerCase().includes(q)
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PRICE FORMATTING (Philippine Peso)
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * Format a number as Philippine Peso currency string.
 */
export function formatPrice(amount: number): string {
  return `₱${amount.toLocaleString("en-PH")}`;
}

/**
 * Get a price summary string for a battery (base + trade-in price).
 */
export function getPriceSummary(batteryId: string): string | null {
  const battery = batteries.find((b) => b.id === batteryId);
  if (!battery) return null;

  const tradeIn = battery.basePrice - battery.tradeInRebate;
  return `${formatPrice(battery.basePrice)} (${formatPrice(tradeIn)} w/ trade-in)`;
}
