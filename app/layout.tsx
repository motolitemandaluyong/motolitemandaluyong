import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { BUSINESS, GEO, SITE_URL } from "@/data/business";
import "./globals.css";

/**
 * Two faces only. Self-hosted and subset by next/font, with a size-adjusted
 * fallback injected automatically, so there is no layout shift (CLS = 0).
 */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Direction contract, emitted as a real HTML comment (React cannot render
 * comment nodes from JSX, hence the hidden host) so it survives the production
 * build and can be audited with grep.
 */
const DIRECTION_CONTRACT = `<!--
IMPECCABLE DIRECTION CONTRACT — seed 7591d38e (revised: simplify)
THESIS: A stranded driver needs a phone number and a straight answer, not an
  interface. The page is a plain, calm service sheet. It refuses the dark
  high-tech console it replaced, and equally refuses decorative minimalism:
  nothing is removed that a driver or the owner actually needs.
OWN-WORLD: White and #F7F8FA surfaces, hairline #E4E7EC rules, near-black text,
  and exactly one accent — brand red #D91F2B for every action. Gold marks
  warranty, green marks open-now; no other color. Montserrat headings, Inter
  body, four type sizes, one shadow.
STORY: The driver sees we are open now, sees the number, learns we test before
  selling, finds their battery size, and calls.
FIRST VIEWPORT: One header row with the number. Headline, one line of copy, one
  red call button, three plain facts. No imagery competing with the action.
FORM: Plain service sheet — brief-pinned simplification of grounded candidate 3.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "24/7 Car Battery Delivery Mandaluyong | Motolite Barangka Drive",
    template: "%s | Motolite Mandaluyong 24/7 Battery Delivery",
  },
  description:
    "Dead battery in Mandaluyong? Motolite FGR Barangka Outlet delivers and installs car and motorcycle batteries on site, 24/7. Free diagnostic check and trade-in savings. Call 0921 286 1591.",
  applicationName: BUSINESS.name,
  authors: [{ name: `${BUSINESS.name} — ${BUSINESS.outlet}` }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  category: "Automotive Services",
  keywords: [
    "24/7 car battery delivery Mandaluyong",
    "Motolite Barangka Drive",
    "dead battery replacement Metro Manila",
    "motolite delivery mandaluyong",
    "car battery replacement barangka",
    "24/7 battery dispatch metro manila",
    "car battery delivery Mandaluyong City",
    "emergency battery service Boni Avenue",
    "battery delivery Shaw Boulevard",
    "motolite outlet Malamig Mandaluyong",
    "roadside battery installation Mandaluyong",
    "car battery trade in Mandaluyong",
    "motorcycle battery delivery Mandaluyong",
    "jumpstart service Mandaluyong",
    "Motolite Gold Excel Enduro price Philippines",
  ],
  alternates: { canonical: "/" },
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
  formatDetection: { telephone: false, address: false, email: false },
  other: {
    "geo.region": "PH-00",
    "geo.placename": BUSINESS.city,
    "geo.position": `${GEO.latitude};${GEO.longitude}`,
    ICBM: `${GEO.latitude}, ${GEO.longitude}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#d91f2b",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-PH"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        {children}
      </body>
    </html>
  );
}
