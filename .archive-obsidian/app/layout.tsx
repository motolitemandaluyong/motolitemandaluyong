import type { Metadata, Viewport } from "next";
import { Inter, Martian_Mono, Montserrat, Oswald } from "next/font/google";
import { BUSINESS, GEO, SITE_URL } from "@/data/business";
import "./globals.css";

/**
 * Fonts are self-hosted and subset by next/font, and Next.js injects a
 * size-adjusted fallback automatically — so swapping in the web font causes
 * no measurable layout shift (CLS = 0).
 */
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/** Measurement face — size codes, CCA, Ah, ETAs, coordinates. */
const martianMono = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

/**
 * Direction contract. Emitted as a real HTML comment (React cannot render
 * comment nodes from JSX, hence the hidden host element) so it survives the
 * production build and can be audited with grep on the built output.
 */
const DIRECTION_CONTRACT = `<!--
IMPECCABLE DIRECTION CONTRACT — seed 7591d38e
THESIS: A roadside battery call is an electrical diagnosis, not a product
  purchase. This page is the dispatcher's diagnostic bench; it refuses the dark
  SaaS hero with its four-stat grid and its row of identical icon cards.
OWN-WORLD: Obsidian carbon #0B0C10 under an etched 56px graticule; machined
  bezels with hairline edges and real cast shadow; phosphor readouts in Martian
  Mono; Oswald condensed caps for display; three tier accents — gold #FFB800
  (Gold), cobalt #2563EB (Excel), ruby #D91F2B (Enduro).
STORY: A stranded driver sees dispatch is genuinely live, learns we measure
  before we sell, finds their exact battery size by make and model, and taps
  0921 286 1591.
FIRST VIEWPORT: Sticky wordmark bar with authorized badge; headline left at
  clamped display scale over value instruments; crimson sweep call button as the
  primary action; live dispatch console with radar sweep and zone ETAs right.
FORM: Diagnostic bench — grounded candidate 3, brief-pinned world, seed 7591d38e.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export const metadata: Metadata = {
  // Resolves all relative metadata URLs (OG images, canonicals) to absolute.
  metadataBase: new URL(SITE_URL),
  title: {
    default: "24/7 Car Battery Delivery Mandaluyong | Motolite Barangka Drive",
    // Sub-pages supply only their own name
    template: "%s | Motolite Mandaluyong 24/7 Battery Delivery",
  },
  description:
    "Dead battery in Mandaluyong? Motolite FGR Barangka Outlet delivers and installs car and motorcycle batteries on site, 24/7. Free diagnostic check, trade-in savings up to ₱1,500, average 30-minute arrival. Call 0921 286 1591.",
  applicationName: BUSINESS.name,
  authors: [{ name: `${BUSINESS.name} — ${BUSINESS.outlet}` }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  category: "Automotive Services",
  keywords: [
    // Primary targets
    "24/7 car battery delivery Mandaluyong",
    "Motolite Barangka Drive",
    "dead battery replacement Metro Manila",
    // Local intent
    "motolite delivery mandaluyong",
    "car battery replacement barangka",
    "24/7 battery dispatch metro manila",
    "car battery delivery Mandaluyong City",
    "emergency battery service Boni Avenue",
    "battery delivery Shaw Boulevard",
    "motolite outlet Malamig Mandaluyong",
    // Service intent
    "roadside battery installation Mandaluyong",
    "car battery trade in Mandaluyong",
    "motorcycle battery delivery Mandaluyong",
    "jumpstart service Mandaluyong",
    "Motolite Gold Excel Enduro price Philippines",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: SITE_URL,
    siteName: `${BUSINESS.name} — ${BUSINESS.outlet}`,
    title: "24/7 Car Battery Delivery in Mandaluyong | Motolite Barangka Drive",
    description:
      "Stranded with a dead battery? We dispatch to your exact location anywhere in Mandaluyong, 24 hours a day. Free installation and diagnostic check. Call 0921 286 1591.",
  },
  twitter: {
    card: "summary_large_image",
    title: "24/7 Car Battery Delivery in Mandaluyong | Motolite Barangka",
    description:
      "Dead battery in Mandaluyong? On-site Motolite delivery and installation, any hour. Free diagnostics and trade-in savings. Call 0921 286 1591.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    // Keep our own tel: links authoritative instead of letting the browser
    // auto-linkify every number in the copy.
    telephone: false,
    address: false,
    email: false,
  },
  other: {
    // Legacy geo hints still consumed by some local directories
    "geo.region": "PH-00",
    "geo.placename": BUSINESS.city,
    "geo.position": `${GEO.latitude};${GEO.longitude}`,
    ICBM: `${GEO.latitude}, ${GEO.longitude}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0c10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-PH"
      className={`${oswald.variable} ${montserrat.variable} ${inter.variable} ${martianMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-carbon font-sans text-ink">
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        {children}
      </body>
    </html>
  );
}
