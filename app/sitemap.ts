import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/business";

/**
 * Generates /sitemap.xml.
 *
 * The site is currently a single landing page, so the homepage is the only
 * canonical URL submitted. Section anchors are intentionally omitted — Google
 * treats `#fragment` URLs as the same document and submitting them adds no
 * indexing value. Add real routes here as they ship (e.g. /barangka,
 * /motorcycle-batteries).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
