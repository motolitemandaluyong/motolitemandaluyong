import { Phone } from "lucide-react";
import { LiveDot } from "@/components/ui/Brand";
import { ButtonLink } from "@/components/ui/Button";
import { BUSINESS, FULL_ADDRESS, valueProps } from "@/data/business";

/**
 * Server Component. One headline, one line of copy, one red button.
 * The three facts below it are plain text separated by hairlines — no cards,
 * no icons competing with the action.
 */
export function HeroSection() {
  return (
    <section id="top" className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="flex items-center gap-2 text-sm font-medium text-green-text">
          <LiveDot />
          Open now — dispatching 24/7 in Mandaluyong
        </p>

        <h1 className="mt-5 max-w-[26ch] font-heading text-[clamp(2rem,5.6vw,3.5rem)] leading-[1.05] font-bold tracking-[-0.02em] text-balance text-ink">
          Dead battery? We come to you.
        </h1>

        <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-ink-soft">
          We deliver and install genuine Motolite batteries anywhere in
          Mandaluyong, any hour. Free testing before we replace anything.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink
            href={BUSINESS.phoneHref}
            size="lg"
            className="w-full sm:w-auto"
            aria-label={`Call ${BUSINESS.phoneDisplay} now`}
          >
            <Phone className="h-5 w-5 shrink-0" aria-hidden />
            Call {BUSINESS.phoneDisplay}
          </ButtonLink>

          <a
            href="#finder"
            className="tap-target inline-flex items-center self-start text-[0.9375rem] font-semibold text-red underline underline-offset-4 hover:text-red-hover"
          >
            Or find your battery size first
          </a>
        </div>

        <p className="mt-6 text-sm text-ink-mute">{FULL_ADDRESS}</p>

        {/* Three facts, plain */}
        <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3 sm:gap-8">
          {valueProps.map((prop) => (
            <div key={prop.title}>
              <dt className="font-heading text-base font-semibold text-ink">
                {prop.title}
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {prop.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
