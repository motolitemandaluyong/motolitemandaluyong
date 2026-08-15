import { AlertTriangle, CircleCheck, PhoneCall } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Panel, SectionHead } from "@/components/ui/Instrument";
import { BUSINESS } from "@/data/business";

interface Measurement {
  label: string;
  value: string;
  unit: string;
  /** Where the needle sits, 0–100 */
  fill: number;
  state: "pass" | "fail";
}

/**
 * SAMPLE READOUTS — illustrative, labeled as such in the UI.
 * These dramatize what the technician's tester reports on arrival. They are not
 * measurements from a real vehicle.
 */
const FAILED_BATTERY: Measurement[] = [
  { label: "Resting voltage", value: "11.9", unit: "V", fill: 34, state: "fail" },
  { label: "Cranking voltage", value: "8.4", unit: "V", fill: 22, state: "fail" },
  { label: "Measured CCA", value: "182", unit: "of 310", fill: 27, state: "fail" },
  { label: "Alternator output", value: "14.1", unit: "V", fill: 88, state: "pass" },
];

const HEALTHY_BATTERY: Measurement[] = [
  { label: "Resting voltage", value: "12.6", unit: "V", fill: 92, state: "pass" },
  { label: "Cranking voltage", value: "10.4", unit: "V", fill: 78, state: "pass" },
  { label: "Measured CCA", value: "298", unit: "of 310", fill: 90, state: "pass" },
  { label: "Alternator output", value: "12.9", unit: "V", fill: 26, state: "fail" },
];

function Gauge({ measurement }: { measurement: Measurement }) {
  const isFail = measurement.state === "fail";
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="readout text-ink-dim">{measurement.label}</span>
        <span
          className={`font-readout text-sm font-semibold tabular-nums ${
            isFail ? "text-crimson-lit" : "text-status-lit"
          }`}
        >
          {measurement.value}
          <span className="ml-1 text-[0.625rem] text-ink-faint">
            {measurement.unit}
          </span>
        </span>
      </div>
      {/* Bar meter with graduated ticks */}
      <div className="relative h-1.5 overflow-hidden rounded-full bg-white/8">
        <div
          className={`h-full rounded-full ${
            isFail ? "bg-crimson" : "bg-status-green"
          }`}
          style={{ width: `${measurement.fill}%` }}
        />
      </div>
    </div>
  );
}

/** Phosphor cranking trace — CSS-animated, no JS. */
function CrankTrace({ tone }: { tone: "crimson" | "green" }) {
  const stroke = tone === "crimson" ? "#ff5a63" : "#4ade80";
  return (
    <svg
      viewBox="0 0 200 48"
      className="h-12 w-full"
      role="img"
      aria-label={
        tone === "crimson"
          ? "Cranking trace collapsing under load"
          : "Cranking trace holding steady under load"
      }
    >
      <path
        d={
          tone === "crimson"
            ? "M0 14h44l8 26 6-20 5 22 6-18 5 20 6-16 5 18 6-14h99"
            : "M0 14h44l8 12 6-8 5 9 6-7 5 8 6-6 5 7 6-5h99"
        }
        fill="none"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinejoin="round"
        strokeDasharray="4 3"
        className="animate-trace"
        style={{ filter: `drop-shadow(0 0 4px ${stroke})` }}
      />
    </svg>
  );
}

function VerdictCard({
  measurements,
  tone,
  verdict,
  detail,
}: {
  measurements: Measurement[];
  tone: "crimson" | "green";
  verdict: string;
  detail: string;
}) {
  const isReplace = tone === "crimson";
  return (
    <Panel tone={isReplace ? "ruby" : "neutral"} className="flex flex-col p-5">
      <div className="graticule-fine mb-4 rounded-lg border border-white/8 bg-carbon/60 px-3 pt-1">
        <CrankTrace tone={tone} />
      </div>

      <div className="flex flex-col gap-3.5">
        {measurements.map((measurement) => (
          <Gauge key={measurement.label} measurement={measurement} />
        ))}
      </div>

      <div className="mt-5 flex items-start gap-2.5 border-t border-white/8 pt-4">
        {isReplace ? (
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-crimson-lit"
            aria-hidden
          />
        ) : (
          <CircleCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-status-lit"
            aria-hidden
          />
        )}
        <div>
          <p className="font-heading text-sm font-bold text-ink-bright">
            {verdict}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-dim">{detail}</p>
        </div>
      </div>
    </Panel>
  );
}

/**
 * Server Component. The mechanism, dramatized: two real tester outcomes side by
 * side, one where the battery is the fault and one where it is not. This is the
 * page's proof that we measure before we sell.
 */
export function DiagnosticBench() {
  return (
    <section
      id="bench"
      className="graticule relative scroll-mt-28 border-b border-white/8 bg-carbon py-16 sm:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal">
          <SectionHead
            title={
              <>
                We measure first.
                <br />
                <span className="text-ink-faint">Then we sell.</span>
              </>
            }
            lede="Every dispatch starts with a computerized load test on your battery, starter draw, and alternator output. If the battery is not the fault, we tell you and you pay nothing for a battery you did not need."
            meta={[
              "Load test",
              "Cranking draw",
              "Alternator output",
              "Free on every call",
            ]}
            className="max-w-3xl"
          />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="reveal">
            <VerdictCard
              measurements={FAILED_BATTERY}
              tone="crimson"
              verdict="Battery has failed — replace"
              detail="Measured cranking amps are 41% below the rated 310 CCA and voltage collapses to 8.4V under load. The alternator is charging correctly, so a new battery fixes this vehicle."
            />
          </div>

          <div className="reveal" style={{ "--rise-delay": "100ms" } as React.CSSProperties}>
            <VerdictCard
              measurements={HEALTHY_BATTERY}
              tone="green"
              verdict="Battery is healthy — do not replace"
              detail="The battery holds 12.6V and 298 CCA, but the alternator is only putting out 12.9V, so nothing is being recharged. A new battery would have died again in days. You need charging system repair, and we will say so."
            />
          </div>
        </div>

        <div className="reveal">
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="readout text-ink-faint">
              Sample tester readouts, shown for illustration
            </p>
            <ButtonLink
              href={BUSINESS.phoneHref}
              variant="bezel"
              size="md"
              className="w-full sm:w-auto"
              aria-label={`Call ${BUSINESS.phoneDisplay} to request a free diagnostic`}
            >
              <PhoneCall className="h-4 w-4" aria-hidden />
              Get a free diagnostic
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
