// ─────────────────────────────────────────────────────────────────────────────
// Emergency roadside FAQs — Motolite Mandaluyong (FGR Barangka Outlet)
// Rendered visibly in FaqSection AND emitted as FAQPage JSON-LD.
// Google requires the on-page copy to match the structured data exactly, so
// these strings are the single source for both. Keep answers plain text.
// ─────────────────────────────────────────────────────────────────────────────

import type { FaqItem } from "@/types/seo";

export const faqs: FaqItem[] = [
  {
    id: "response-time",
    question:
      "How fast can you reach me if my car battery dies in Mandaluyong?",
    answer:
      "Our average arrival time is 30 minutes anywhere in Mandaluyong City. Dispatch runs from 488D Barangka Drive, so Barangka and Malamig are usually reached in 15 to 20 minutes, while Boni Avenue, Shaw Boulevard, Highway Hills, Pioneer, and Wack-Wack typically take 20 to 40 minutes depending on traffic. Call 0921 286 1591 and we will confirm an exact ETA for your location.",
  },
  {
    id: "open-hours",
    question: "Are you really open 24/7, including holidays?",
    answer:
      "Yes. We accept calls and dispatch technicians 24 hours a day, 7 days a week, including Sundays, holidays, and during storm conditions when it is safe to travel. There is no after-hours surcharge for emergency battery delivery inside Mandaluyong.",
  },
  {
    id: "trade-in",
    question: "How much is deducted for my old battery on trade-in?",
    answer:
      "Trade-in rebates range from ₱600 to ₱1,500 depending on the battery size and series. As examples, an NS40ZL trades in for about ₱600 to ₱800, a 3SMF for about ₱900 to ₱1,200, and a DIN75 for up to ₱1,500. We collect your old battery on the spot and apply the deduction to your total before you pay.",
  },
  {
    id: "delivery-fee",
    question: "Do you charge for delivery and installation?",
    answer:
      "Delivery and installation are free anywhere within Mandaluyong City. Our technician brings the battery, terminal tools, and cleaning materials, installs it on site, and tests the charging system before leaving. Nearby areas such as San Juan, Ortigas Center, Kapitolyo, and Guadalupe are also served, so please confirm when you call.",
  },
  {
    id: "diagnostic",
    question: "What if my battery is not actually the problem?",
    answer:
      "We run a free computerized diagnostic before replacing anything, covering battery load, alternator output, and charging voltage. If the fault is your alternator, starter, or a parasitic drain, we tell you and you are under no obligation to buy a battery. A jumpstart to get you moving is still free of charge.",
  },
  {
    id: "warranty-claim",
    question: "How do I claim the warranty on my Motolite battery?",
    answer:
      "Motolite Gold and Excel carry a 24-month warranty and Enduro carries 15 months, counted from the date on your official receipt and the warranty sticker on the casing. Call 0921 286 1591 or bring the battery and receipt to 488D Barangka Drive. We perform a load test, and if the unit fails within the warranty period from a manufacturing defect we replace it on a pro-rated basis per Motolite's nationwide policy.",
  },
  {
    id: "warranty-void",
    question: "What voids a Motolite battery warranty?",
    answer:
      "Physical damage to the casing, a broken or removed warranty sticker, incorrect installation by a third party, deep discharge from leaving lights or accessories on, and damage from a faulty alternator or overcharging are not covered. Keep your receipt and let us handle installation so your coverage stays intact.",
  },
  {
    id: "battery-size",
    question: "How do I know which battery size fits my vehicle?",
    answer:
      "Use the battery finder on this page to match your vehicle type, make, and model to the correct JIS, DIN, or BCI size. For example, a Toyota Vios uses NS40ZL, a Fortuner uses 3SMF, a Honda CR-V uses 55D23L, and a Ford Ranger uses DIN66. If your model is not listed, call us and we can identify the size from your plate number or a photo of your engine bay.",
  },
  {
    id: "motorcycle",
    question: "Do you deliver motorcycle batteries too?",
    answer:
      "Yes. We stock 12V maintenance-free motorcycle batteries in MF5L-B, MF7A-B, MF9-B, and MF12A-B sizes for units such as the Honda Click, Beat, PCX, and ADV, the Yamaha NMAX, Aerox, and Mio, the Suzuki Raider, and the Kawasaki Ninja 400. Motorcycle batteries start at ₱850 with trade-in.",
  },
  {
    id: "payment",
    question: "What payment methods do you accept on site?",
    answer:
      "Our technicians accept cash, GCash, and Maya on site, and bank transfer can be arranged for fleet or corporate accounts. An official receipt is issued at the point of installation, which also serves as your warranty proof, so keep it safe.",
  },
];
