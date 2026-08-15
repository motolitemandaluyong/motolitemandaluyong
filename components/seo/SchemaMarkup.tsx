import type { JsonLdNode } from "@/types/seo";
import {
  BUSINESS,
  GEO,
  POSTAL_CODE,
  PRICE_RANGE,
  SITE_URL,
  coverageZones,
  nearbyAreas,
} from "@/data/business";
import { faqs } from "@/data/faqs";
import { seriesLineup } from "@/data/batteries";

// ─────────────────────────────────────────────────────────────────────────────
// Stable @id anchors. Using fragment ids on the canonical URL lets the nodes
// cross-reference each other into one connected graph.
// ─────────────────────────────────────────────────────────────────────────────
const ID = {
  store: `${SITE_URL}/#autopartsstore`,
  business: `${SITE_URL}/#automotivebusiness`,
  emergency: `${SITE_URL}/#emergencyservice`,
  website: `${SITE_URL}/#website`,
  faq: `${SITE_URL}/#faq`,
  place: `${SITE_URL}/#place`,
} as const;

/**
 * Open 24/7. Google's structured data guidelines encode an all-day business as
 * opens 00:00 / closes 23:59 rather than a literal 24:00, which some parsers
 * reject.
 */
const OPENING_HOURS: JsonLdNode = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  opens: "00:00",
  closes: "23:59",
};

const POSTAL_ADDRESS: JsonLdNode = {
  "@type": "PostalAddress",
  streetAddress: BUSINESS.street,
  addressLocality: BUSINESS.city,
  addressRegion: BUSINESS.region,
  postalCode: POSTAL_CODE,
  addressCountry: "PH",
};

const GEO_COORDINATES: JsonLdNode = {
  "@type": "GeoCoordinates",
  latitude: GEO.latitude,
  longitude: GEO.longitude,
};

/** 15km dispatch radius around the Barangka Drive outlet */
const SERVICE_AREA: JsonLdNode = {
  "@type": "GeoCircle",
  geoMidpoint: GEO_COORDINATES,
  geoRadius: "15000",
};

/** Cities and districts we dispatch to, for areaServed */
const AREAS_SERVED: JsonLdNode[] = [
  { "@type": "City", name: "Mandaluyong City" },
  ...coverageZones.map((zone) => ({
    "@type": "Place",
    name: `${zone.name}, Mandaluyong City`,
  })),
  ...nearbyAreas.map((area) => ({ "@type": "Place", name: area })),
];

const CONTACT_POINT: JsonLdNode = {
  "@type": "ContactPoint",
  telephone: BUSINESS.phoneE164,
  contactType: "emergency dispatch",
  areaServed: "PH",
  availableLanguage: ["en", "fil"],
  hoursAvailable: OPENING_HOURS,
};

/** Battery catalog exposed as an OfferCatalog on the store node */
const OFFER_CATALOG: JsonLdNode = {
  "@type": "OfferCatalog",
  name: "Motolite Battery Lineup",
  itemListElement: seriesLineup.map((tier) => ({
    "@type": "Offer",
    name: tier.label,
    description: `${tier.tagline}. ${tier.warrantyMonths}-month nationwide warranty.`,
    price: tier.startingPrice,
    priceCurrency: "PHP",
    availability: "https://schema.org/InStock",
    warranty: {
      "@type": "WarrantyPromise",
      durationOfWarranty: {
        "@type": "QuantitativeValue",
        value: tier.warrantyMonths,
        unitCode: "MON",
      },
    },
    itemOffered: {
      "@type": "Product",
      name: tier.label,
      category: "Automotive Battery",
      brand: { "@type": "Brand", name: "Motolite" },
    },
  })),
};

/** Free services bundled with every dispatch */
const SERVICE_CATALOG: JsonLdNode = {
  "@type": "OfferCatalog",
  name: "Emergency Roadside Battery Services",
  itemListElement: [
    "24/7 emergency car battery delivery",
    "On-site battery installation",
    "Free computerized battery and alternator diagnostic",
    "Free jumpstart assistance",
    "Old battery trade-in and disposal",
    "Motorcycle battery replacement",
  ].map((service) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: service },
  })),
};

/**
 * Server Component. Emits one connected JSON-LD @graph covering the store,
 * the automotive business, the 24/7 emergency service, the site, and the FAQ.
 *
 * Rendered on the server only — this ships zero JavaScript to the browser.
 */
export function SchemaMarkup() {
  const graph: JsonLdNode[] = [
    // ── AutoPartsStore: the retail outlet ─────────────────────────────────
    {
      "@type": "AutoPartsStore",
      "@id": ID.store,
      name: `${BUSINESS.name} — ${BUSINESS.outlet}`,
      alternateName: "Motolite Barangka Drive",
      description:
        "Authorized Motolite dealer in Mandaluyong City offering 24/7 car and motorcycle battery delivery, on-site installation, free diagnostic testing, and old battery trade-in.",
      url: SITE_URL,
      telephone: BUSINESS.phoneE164,
      priceRange: PRICE_RANGE,
      currenciesAccepted: "PHP",
      paymentAccepted: "Cash, GCash, Maya, Bank Transfer",
      address: POSTAL_ADDRESS,
      geo: GEO_COORDINATES,
      hasMap: `https://www.google.com/maps/search/?api=1&query=${GEO.latitude},${GEO.longitude}`,
      openingHoursSpecification: OPENING_HOURS,
      areaServed: AREAS_SERVED,
      contactPoint: CONTACT_POINT,
      hasOfferCatalog: OFFER_CATALOG,
      brand: { "@type": "Brand", name: "Motolite" },
      knowsLanguage: ["en", "fil"],
      isAccessibleForFree: false,
      publicAccess: true,
      smokingAllowed: false,
      parentOrganization: {
        "@type": "Organization",
        name: "Oriental & Motolite Marketing Corporation",
      },
    },

    // ── AutomotiveBusiness: the installation / service side ────────────────
    {
      "@type": "AutomotiveBusiness",
      "@id": ID.business,
      name: `${BUSINESS.name} Battery Installation Service`,
      description:
        "Mobile battery replacement and charging system diagnostics for cars, SUVs, pickups, and motorcycles across Mandaluyong City and nearby Metro Manila areas.",
      url: SITE_URL,
      telephone: BUSINESS.phoneE164,
      priceRange: PRICE_RANGE,
      address: POSTAL_ADDRESS,
      geo: GEO_COORDINATES,
      openingHoursSpecification: OPENING_HOURS,
      areaServed: AREAS_SERVED,
      hasOfferCatalog: SERVICE_CATALOG,
      parentOrganization: { "@id": ID.store },
    },

    // ── EmergencyService: the 24/7 roadside dispatch ───────────────────────
    {
      "@type": "EmergencyService",
      "@id": ID.emergency,
      name: "24/7 Emergency Car Battery Dispatch — Mandaluyong",
      description:
        "Round-the-clock roadside assistance for dead car batteries in Mandaluyong City. Average arrival time of 30 minutes with free delivery, installation, and jumpstart.",
      url: SITE_URL,
      telephone: BUSINESS.phoneE164,
      address: POSTAL_ADDRESS,
      geo: GEO_COORDINATES,
      openingHoursSpecification: OPENING_HOURS,
      areaServed: SERVICE_AREA,
      availableService: {
        "@type": "Service",
        name: "Emergency battery delivery and installation",
        serviceType: "Roadside battery replacement",
        provider: { "@id": ID.store },
        areaServed: AREAS_SERVED,
        hoursAvailable: OPENING_HOURS,
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: {
            "@type": "ContactPoint",
            telephone: BUSINESS.phoneE164,
          },
          serviceUrl: SITE_URL,
        },
      },
      provider: { "@id": ID.store },
    },

    // ── Place: physical location for map/local packs ───────────────────────
    {
      "@type": "Place",
      "@id": ID.place,
      name: `${BUSINESS.name} — ${BUSINESS.outlet}`,
      address: POSTAL_ADDRESS,
      geo: GEO_COORDINATES,
      telephone: BUSINESS.phoneE164,
      openingHoursSpecification: OPENING_HOURS,
    },

    // ── WebSite ───────────────────────────────────────────────────────────
    {
      "@type": "WebSite",
      "@id": ID.website,
      url: SITE_URL,
      name: `${BUSINESS.name} — 24/7 Battery Delivery`,
      inLanguage: "en-PH",
      publisher: { "@id": ID.store },
    },

    // ── FAQPage: rich snippet candidates ──────────────────────────────────
    {
      "@type": "FAQPage",
      "@id": ID.faq,
      url: `${SITE_URL}/#faq`,
      inLanguage: "en-PH",
      isPartOf: { "@id": ID.website },
      about: { "@id": ID.store },
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        "@id": `${SITE_URL}/#faq-${faq.id}`,
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      // Escaping `<` prevents the serialized payload from ever closing the
      // script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
