"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import type { BatteryModel, VehicleCategory } from "@/types/battery";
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

function Select({
  id,
  label,
  value,
  options,
  placeholder,
  disabled = false,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink-soft">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "tap-target w-full appearance-none rounded-xl border bg-canvas px-4 py-3 pr-10 text-[0.9375rem] transition-colors",
            disabled
              ? "cursor-not-allowed border-line text-ink-mute"
              : "border-line text-ink hover:border-ink-mute focus:border-red"
          )}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-mute"
          aria-hidden
        />
      </div>
    </div>
  );
}

/** One battery option, as a plain row. */
function BatteryRow({ battery }: { battery: BatteryModel }) {
  const tradeInPrice = battery.basePrice - battery.tradeInRebate;

  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3.5 last:border-0">
      <div className="min-w-0">
        <p className="font-heading text-[0.9375rem] font-semibold text-ink">
          Motolite {battery.series}
        </p>
        <p className="mt-0.5 text-sm text-ink-mute">
          {battery.warrantyMonths}-month warranty · {battery.cca} CCA ·{" "}
          {battery.ah} Ah
        </p>
      </div>
      <div className="text-right">
        <p className="font-heading text-lg font-bold text-ink">
          {formatPrice(tradeInPrice)}
        </p>
        <p className="text-xs text-ink-mute">
          with trade-in · was {formatPrice(battery.basePrice)}
        </p>
      </div>
    </div>
  );
}

/**
 * Client Component — the only one on the page.
 *
 * Pick vehicle type, make, and model; the matching battery size and prices
 * appear immediately. Filtering runs in memory, so there is no reload and no
 * network request.
 */
export function BatteryFinder() {
  const [category, setCategory] = useState<VehicleCategory | "">("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");

  const makes = useMemo(
    () => (category ? getMakesByCategory(category) : []),
    [category]
  );

  const models = useMemo(
    () => (category && make ? getModelsByCategoryAndMake(category, make) : []),
    [category, make]
  );

  const results = useMemo(
    () => (category && make && model ? getFitmentResults(category, make, model) : []),
    [category, make, model]
  );

  return (
    <section
      id="finder"
      className="scroll-mt-24 border-b border-line bg-canvas py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading />

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Select
            id="vehicle-type"
            label="Vehicle type"
            value={category}
            options={CATEGORIES}
            placeholder="Select"
            onChange={(value) => {
              setCategory(value as VehicleCategory | "");
              setMake("");
              setModel("");
            }}
          />
          <Select
            id="vehicle-make"
            label="Make"
            value={make}
            options={makes}
            placeholder={category ? "Select" : "Pick a type first"}
            disabled={!category}
            onChange={(value) => {
              setMake(value);
              setModel("");
            }}
          />
          <Select
            id="vehicle-model"
            label="Model"
            value={model}
            options={models}
            placeholder={make ? "Select" : "Pick a make first"}
            disabled={!make}
            onChange={setModel}
          />
        </div>

        <div aria-live="polite" className="mt-8">
          {results.length === 0 ? (
            <p className="text-sm text-ink-soft">
              Not sure of your model? Call{" "}
              <a
                href={BUSINESS.phoneHref}
                className="font-semibold text-red underline underline-offset-4"
              >
                {BUSINESS.phoneDisplay}
              </a>{" "}
              and we will identify it from your plate.
            </p>
          ) : (
            <div className="flex flex-col gap-6">
              {results.map((result) => (
                <div
                  key={`${result.fitment.model}-${result.fitment.yearRange[0]}`}
                  className="rounded-2xl border border-line bg-canvas p-5 shadow-card sm:p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
                    <p className="font-heading text-lg font-bold text-ink">
                      {result.fitment.make} {result.fitment.model}
                      <span className="ml-2 text-sm font-normal text-ink-mute">
                        {result.fitment.yearRange[0]}–
                        {result.fitment.yearRange[1]}
                      </span>
                    </p>
                    <p className="text-sm text-ink-soft">
                      Battery size{" "}
                      <span className="font-heading font-bold text-ink">
                        {result.fitment.recommendedSize}
                      </span>
                    </p>
                  </div>

                  <div className="mt-1">
                    {result.recommended.map((battery) => (
                      <BatteryRow key={battery.id} battery={battery} />
                    ))}
                  </div>

                  <a
                    href={BUSINESS.phoneHref}
                    className="tap-target mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red px-5 py-3 font-heading font-semibold text-white transition-colors hover:bg-red-hover sm:w-auto"
                    aria-label={`Call ${BUSINESS.phoneDisplay} to order a battery for your ${result.fitment.make} ${result.fitment.model}`}
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden />
                    Call to order
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Local heading so this client file does not pull in a server component. */
function SectionHeading() {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="font-heading text-[clamp(1.5rem,3.6vw,2.125rem)] leading-tight font-bold tracking-[-0.015em] text-balance text-ink">
        Find your battery size
      </h2>
      <p className="max-w-[62ch] text-base leading-relaxed text-ink-soft">
        Pick your vehicle and we will show the right battery and the price after
        trade-in.
      </p>
    </div>
  );
}
