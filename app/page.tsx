import type { Metadata } from "next";
import { BatteryFinder } from "@/components/features/BatteryFinder";
import { SchemaMarkup } from "@/components/seo/SchemaMarkup";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { MobileCallBar } from "@/components/sections/MobileCallBar";
import { ProductLineupGrid } from "@/components/sections/ProductLineupGrid";
import { ServiceCoverage } from "@/components/sections/ServiceCoverage";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { BUSINESS, FULL_ADDRESS } from "@/data/business";

export const metadata: Metadata = {
  title: {
    absolute:
      "24/7 Car Battery Delivery Mandaluyong | Motolite Barangka Drive | Dead Battery Replacement",
  },
  description: `Emergency car battery delivery and installation in Mandaluyong City, open 24/7 at ${FULL_ADDRESS}. Motolite Gold, Excel, and Enduro with up to 24-month warranty, free diagnostic check, and trade-in savings. Call ${BUSINESS.phoneDisplay}.`,
  alternates: { canonical: "/" },
  openGraph: {
    title:
      "Dead Battery in Mandaluyong? 24/7 Motolite Delivery from Barangka Drive",
    description:
      "We deliver and install anywhere in Mandaluyong — Barangka, Malamig, Boni, Highway Hills, Pioneer, Shaw, Wack-Wack. Free testing and installation.",
  },
};

/**
 * Server Component. Simple top-to-bottom reading order: what we do → how it
 * works → find your battery → prices → where we go → questions.
 *
 * BatteryFinder is the only component that ships JavaScript.
 */
export default function Home() {
  return (
    <>
      <SchemaMarkup />

      <SiteHeader />

      {/* Bottom padding clears the fixed mobile call bar */}
      <main className="flex-1 pb-24 md:pb-0">
        <HeroSection />
        <HowItWorks />
        <BatteryFinder />
        <ProductLineupGrid />
        <ServiceCoverage />
        <FaqSection />
      </main>

      <Footer />
      <MobileCallBar />
    </>
  );
}
