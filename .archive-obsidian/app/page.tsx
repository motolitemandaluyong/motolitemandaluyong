import type { Metadata } from "next";
import { BatteryFinder } from "@/components/features/BatteryFinder";
import { MobileStickyCTA } from "@/components/features/MobileStickyCTA";
import { SchemaMarkup } from "@/components/seo/SchemaMarkup";
import { DiagnosticBench } from "@/components/sections/DiagnosticBench";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProductLineupGrid } from "@/components/sections/ProductLineupGrid";
import { ServiceCoverage } from "@/components/sections/ServiceCoverage";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { BUSINESS, FULL_ADDRESS } from "@/data/business";

/**
 * Page-level metadata. Overrides the layout defaults with copy tuned to the
 * emergency search intent that lands here ("dead battery near me").
 */
export const metadata: Metadata = {
  title: {
    absolute:
      "24/7 Car Battery Delivery Mandaluyong | Motolite Barangka Drive | Dead Battery Replacement",
  },
  description: `Emergency car battery delivery and installation in Mandaluyong City, open 24/7 at ${FULL_ADDRESS}. Motolite Gold, Excel, and Enduro with up to 24-month warranty, free computerized diagnostic check, and trade-in savings up to ₱1,500. Average arrival 30 minutes. Call ${BUSINESS.phoneDisplay}.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Dead Battery in Mandaluyong? 24/7 Motolite Delivery from Barangka Drive",
    description:
      "We dispatch to your exact location across Barangka, Malamig, Boni, Highway Hills, Pioneer, Shaw Boulevard, and Wack-Wack. Free installation and diagnostics, trade-in accepted.",
  },
};

/**
 * Server Component. Composes the landing page. Only BatteryFinder,
 * MobileStickyCTA, and the motion wrappers (SpotlightBackdrop, Reveal,
 * TiltPanel) ship JavaScript; every section's content is server-rendered.
 *
 * Scroll pacing: dense hero console → measured proof → interactive finder →
 * dense price ladder → scannable zone board → quiet FAQ → anchored close.
 */
export default function Home() {
  return (
    <>
      {/* Structured data — server-rendered, zero client JS */}
      <SchemaMarkup />

      <SiteHeader />

      {/* Bottom padding clears the fixed mobile dispatch bar */}
      <main className="flex-1 pb-24 md:pb-0">
        <HeroSection />
        <DiagnosticBench />
        <BatteryFinder />
        <ProductLineupGrid />
        <ServiceCoverage />
        <FaqSection />
      </main>

      <Footer />
      <MobileStickyCTA />
    </>
  );
}
