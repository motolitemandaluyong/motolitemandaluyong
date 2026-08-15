import { SectionHead } from "@/components/ui/Section";
import { BUSINESS } from "@/data/business";

/**
 * Server Component. Replaces the old instrument-panel proof with plain
 * language. The numbers are kept because this is a real sequence the customer
 * moves through, not decoration.
 */
const STEPS: { title: string; detail: string }[] = [
  {
    title: "You call and tell us where you are",
    detail: `Give us your landmark and your car model on ${BUSINESS.phoneDisplay}. We confirm the battery and the price before we leave.`,
  },
  {
    title: "We test before we replace",
    detail:
      "Our technician checks your battery, starter, and alternator on the spot. If the battery is not the problem, we tell you and you pay nothing for one.",
  },
  {
    title: "We install and take the old one",
    detail:
      "Installation is free, your old battery is credited as trade-in, and you get an official receipt that serves as your warranty.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-24 border-b border-line bg-canvas-alt py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          title="How it works"
          lede="Three steps, no surprises on the bill."
        />

        <ol className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-10">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span
                className="font-heading text-2xl font-bold text-red"
                aria-hidden
              >
                {index + 1}
              </span>
              <h3 className="mt-2 font-heading text-base font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
