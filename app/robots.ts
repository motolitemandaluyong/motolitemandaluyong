import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/business";

/**
 * Generates /robots.txt.
 * All standard search crawlers are allowed across the whole site; only Next.js
 * internals and API routes are excluded. Aggressive SEO scrapers are blocked
 * to keep crawl budget and server load sane.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      {
        // Explicit allows for the crawlers that matter for local search
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Googlebot-Mobile",
          "Bingbot",
          "Slurp",
          "DuckDuckBot",
          "Applebot",
          "facebookexternalhit",
          "Twitterbot",
        ],
        allow: "/",
      },
      {
        // Commercial backlink scrapers — no SEO benefit, real bandwidth cost
        userAgent: ["AhrefsBot", "SemrushBot", "DotBot", "MJ12bot"],
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
