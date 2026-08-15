"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Car,
  ChevronDown,
  PhoneCall,
  RotateCcw,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type {
  BatteryModel,
  BatterySeries,
  VehicleCategory,
} from "@/types/battery";
import { BUSINESS } from "@/data/business";
import {
  formatPrice,
  getAvailableCategories,
  getFitmentResults,
  getMakesByCategory,
  getModelsByCategoryAndMake,
} from "@/utils/calculator";
import { cn } from "@/utils/cn";

/** Computed once at module scope, not per render. */
const CATEGORIES: VehicleCategory[] = getAvailableCategories();

/** Series → tier illumination, matching the lineup section. */
const SERIES_SKIN: Record<BatterySeries, { text: string; edge: string }> = {
  Gold: { text: "text-gold", edge: "border-gold/35" },
  Excel: { text: "text-cobalt-lit", edge: "border-cobalt/40" },
  Enduro: { text: "text-crimson-lit", edge: "border-crimson/40" },
  Champion: { text: "text-ink", edge: "border-white/10" },
};

// ─────────────────────────────────────────────────────────────────────────────

interface SelectFieldProps {
  id: string;
  step: number;
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}

/** Native select — reliable one-handed on mobile, keyboard accessible. */
function SelectField({
  id,
  step,
  label,
  value,
  options,
  placeholder,
  disabled = false,
  onChange,
}: SelectFieldProps) {
  const isFilled = value !== "";

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-center gap-2">
        <span
          className={cn(
            "font-readout flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border text-[0.5625rem] font-semibold transition-colors",
            isFilled
              ? "border-gold/60 bg-gold/15 text-gold"
              : "border-white/12 text-ink-faint"
          )}
        >
          {step}
        </span>
        <span className="readout text-ink-dim">{label}</span>
      </label>

      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "tap-target w-full appearance-none rounded-lg border bg-carbon px-4 py-3 pr-11 font-heading text-sm font-semibold transition-colors",
            disabled
              ? "cursor-not-allowed border-white/6 text-ink-faint"
              : "border-white/12 text-ink-bright hover:border-gold/50 focus:border-gold"
          )}
        >
          <option value="" style={{ backgroundColor: "#0b0c10" }}>
            {placeholder}
          </option>
          {options.map((option) => (
            <option
              key={option}
              value={option}
              style={{ backgroundColor: "#0b0c10" }}
            >
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-faint"
          aria-hidden
        />
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-white/6 py-1.5 last:border-0">
      <dt className="readout text-ink-faint">{label}</dt>
      <dd className="font-readout text-xs font-semibold text-ink-bright tabular-nums">
        {value}
      </dd>
    </div>
  );
}

function BatteryResultCard({
  battery,
  isUpgrade,
}: {
  battery: BatteryModel;
  isUpgrade?: boolean;
}) {
  const skin = SERIES_SKIN[battery.series];
  const tradeInPrice = battery.basePrice - battery.tradeInRebate;

  return (
    <div
      className={cn(
        "flex flex-col rounded-xl border bg-white/[0.03] p-4 backdrop-blur-xl",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_16px_36px_-16px_rgba(0,0,0,0.9)]",
        skin.edge
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-display text-base leading-tight font-bold text-ink-bright uppercase">
            {battery.name}
          </p>
          <p className="readout mt-1 text-ink-faint">
            {battery.standard} {battery.sizeCode} · {battery.voltage}V
          </p>
        </div>
        <span
          className={cn(
            "flex shrink-0 items-center gap-1 rounded border px-1.5 py-1",
            skin.edge
          )}
        >
          <ShieldCheck className={cn("h-3 w-3", skin.text)} aria-hidden />
          <span
            className={cn("font-readout text-[0.5625rem] font-semibold", skin.text)}
          >
            {battery.warrantyMonths}MO
          </span>
        </span>
      </div>

      {isUpgrade ? (
        <p className="mt-3 flex items-center gap-1.5 self-start rounded border border-gold/35 px-2 py-1">
          <Zap className="h-3 w-3 text-gold" aria-hidden />
          <span className="readout text-gold">More cranking power</span>
        </p>
      ) : null}

      <dl className="mt-4">
        <SpecRow label="Cold crank" value={`${battery.cca} CCA`} />
        <SpecRow label="Capacity" value={`${battery.ah} Ah`} />
      </dl>

      <div className="mt-4 rounded-lg border border-white/8 bg-carbon/70 p-3">
        <p className="font-display text-xl leading-none font-bold text-ink-bright tabular-nums">
          {formatPrice(tradeInPrice)}
        </p>
        <p className="readout mt-1.5 text-ink-faint">
          with trade-in · save {formatPrice(battery.tradeInRebate)}
        </p>
      </div>
    </div>
  );
}

/** Animated fitment connector: charge travelling from vehicle to battery. */
function FitmentBeam() {
  return (
    <div className="relative hidden h-px flex-1 sm:block" aria-hidden>
      <div className="absolute inset-0 bg-white/10" />
      <div className="animate-beam-flow absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,var(--color-gold)_45%,var(--color-crimson)_55%,transparent_100%)] bg-[length:200%_100%]" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

/**
 * Client leaf. Cascading vehicle type → make → model lookup that resolves the
 * correct JIS/DIN/BCI size code and renders live specs and trade-in pricing.
 *
 * Filtering runs in memory against the static fitment dataset: results appear
 * instantly with no reload and no network round trip. Height and step
 * transitions animate so the panel never jumps as options resolve.
 */
export function BatteryFinder() {
  const [category, setCategory] = useState<VehicleCategory | "">("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const prefersReduced = useReducedMotion();

  const makes = useMemo(
    () => (category ? getMakesByCategory(category) : []),
    [category]
  );

  const models = useMemo(
    () => (category && make ? getModelsByCategoryAndMake(category, make) : []),
    [category, make]
  );

  const results = useMemo(
    () =>
      category && make && model ? getFitmentResults(category, make, model) : [],
    [category, make, model]
  );

  function handleCategoryChange(value: string): void {
    setCategory(value as VehicleCategory | "");
    setMake("");
    setModel("");
  }

  function handleMakeChange(value: string): void {
    setMake(value);
    setModel("");
  }

  function handleReset(): void {
    setCategory("");
    setMake("");
    setModel("");
  }

  const hasSelection = Boolean(category || make || model);
  const transition = prefersReduced
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <section
      id="finder"
      className="graticule relative scroll-mt-28 border-b border-white/8 bg-carbon py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-[clamp(1.75rem,4.8vw,3.25rem)] leading-[0.98] font-bold tracking-[-0.02em] text-balance text-ink-bright uppercase">
            You know the car.
            <br />
            <span className="text-ink-faint">We know the code.</span>
          </h2>
          <p className="max-w-[65ch] text-base leading-relaxed text-ink">
            Nobody memorizes their battery size at the roadside. Pick your
            vehicle and we will resolve the exact JIS, DIN, or BCI fitment with
            live specs and trade-in pricing.
          </p>
          <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/8 pt-3">
            {["JIS", "DIN", "BCI", `${CATEGORIES.length} vehicle types`].map(
              (item) => (
                <span key={item} className="readout text-ink-faint">
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        {/* ── Selector console ─────────────────────────────────────────── */}
        <div className="mt-10 rounded-2xl border border-white/9 bg-white/[0.03] p-5 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:p-7">
          <div className="grid gap-5 sm:grid-cols-3">
            <SelectField
              id="vehicle-type"
              step={1}
              label="Vehicle type"
              value={category}
              options={CATEGORIES}
              placeholder="Select type"
              onChange={handleCategoryChange}
            />
            <SelectField
              id="vehicle-make"
              step={2}
              label="Make"
              value={make}
              options={makes}
              placeholder={category ? "Select make" : "Pick a type first"}
              disabled={!category}
              onChange={handleMakeChange}
            />
            <SelectField
              id="vehicle-model"
              step={3}
              label="Model"
              value={model}
              options={models}
              placeholder={make ? "Select model" : "Pick a make first"}
              disabled={!make}
              onChange={setModel}
            />
          </div>

          <AnimatePresence initial={false}>
            {hasSelection ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={transition}
                className="overflow-hidden"
              >
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-ink-dim transition-colors hover:text-gold"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                  Reset selection
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* ── Results ──────────────────────────────────────────────────── */}
        <div aria-live="polite" className="mt-8">
          <AnimatePresence mode="wait" initial={false}>
            {results.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transition}
                className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/12 px-6 py-14 text-center"
              >
                <Car className="h-8 w-8 text-ink-faint" aria-hidden />
                <p className="font-heading text-sm font-bold text-ink-dim">
                  {hasSelection
                    ? "Complete all three steps to see your exact fitment."
                    : "Select your vehicle type to begin."}
                </p>
                <p className="max-w-md text-xs leading-relaxed text-ink-faint">
                  Model not listed? Call{" "}
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-gold underline underline-offset-4"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>{" "}
                  and we will identify it from your plate or engine bay.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`${category}-${make}-${model}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={transition}
                className="flex flex-col gap-8"
              >
                {results.map((result) => {
                  const { fitment } = result;
                  return (
                    <article
                      key={`${fitment.model}-${fitment.yearRange[0]}`}
                      className="rounded-2xl border border-white/9 bg-white/[0.03] p-5 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:p-7"
                    >
                      {/* Fitment resolution: vehicle → beam → size code */}
                      <div className="flex flex-col gap-4 border-b border-white/8 pb-5 sm:flex-row sm:items-center sm:gap-5">
                        <div className="min-w-0">
                          <p className="font-display text-xl leading-tight font-bold text-ink-bright uppercase">
                            {fitment.make} {fitment.model}
                          </p>
                          <p className="readout mt-1 text-ink-faint">
                            {fitment.yearRange[0]}–{fitment.yearRange[1]} ·{" "}
                            {fitment.fuelType} · {fitment.category}
                          </p>
                        </div>

                        <FitmentBeam />

                        <div className="shrink-0 rounded-lg border border-gold/35 bg-gold/[0.08] px-4 py-2.5">
                          <p className="readout text-ink-dim">Fits size</p>
                          <p className="font-display text-xl leading-none font-bold text-gold">
                            {fitment.recommendedSize}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {result.recommended.map((battery) => (
                          <BatteryResultCard
                            key={battery.id}
                            battery={battery}
                          />
                        ))}
                      </div>

                      {result.upgrades.length > 0 ? (
                        <>
                          <p className="mt-7 flex items-center gap-2 font-heading text-sm font-bold text-ink-bright">
                            <ArrowRight
                              className="h-4 w-4 text-gold"
                              aria-hidden
                            />
                            Step up to {fitment.upgradeSize}
                          </p>
                          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {result.upgrades.map((battery) => (
                              <BatteryResultCard
                                key={battery.id}
                                battery={battery}
                                isUpgrade
                              />
                            ))}
                          </div>
                        </>
                      ) : null}

                      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-white/8 bg-carbon/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-ink">
                          Installed at your location tonight, free within
                          Mandaluyong.
                        </p>
                        <a
                          href={BUSINESS.phoneHref}
                          className="tap-target relative isolate inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-lg bg-crimson px-5 py-3 font-heading text-sm font-bold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_10px_28px_-8px_rgba(217,31,43,0.75)] transition-colors hover:bg-crimson-hover"
                          aria-label={`Call ${BUSINESS.phoneDisplay} to order a battery for your ${fitment.make} ${fitment.model}`}
                        >
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]"
                          >
                            <span className="animate-metal-sweep absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                          </span>
                          <PhoneCall className="h-4 w-4" aria-hidden />
                          Order this battery
                        </a>
                      </div>
                    </article>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
