import {
  OG_ALT,
  OG_CONTENT_TYPE,
  OG_SIZE,
  renderOgImage,
} from "@/components/seo/og-image";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/**
 * Twitter needs its own file convention — it does not fall back to
 * opengraph-image for `twitter:image`.
 */
export default function Image() {
  return renderOgImage();
}
