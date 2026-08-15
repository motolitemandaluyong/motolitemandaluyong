import { ImageResponse } from "next/og";
import { BUSINESS, FULL_ADDRESS } from "@/data/business";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";
export const OG_ALT =
  "Motolite Mandaluyong FGR Barangka Outlet — 24/7 car battery delivery and installation, call 0921 286 1591";

/**
 * Shared social card for both the OpenGraph and Twitter routes.
 *
 * Rendered by Satori, which supports a small CSS subset: every element with
 * multiple children needs an explicit `display: flex`. Matches the page —
 * white ground, one red accent, dark text.
 */
export function renderOgImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "72px",
          position: "relative",
        }}
      >
        {/* Brand rule */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "10px",
            display: "flex",
            backgroundColor: "#D91F2B",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              fontWeight: 600,
              color: "#15803D",
            }}
          >
            Open now · 24/7
          </div>

          <div
            style={{
              display: "flex",
              marginTop: "24px",
              fontSize: "76px",
              fontWeight: 700,
              color: "#17181B",
              lineHeight: 1.08,
              letterSpacing: "-2px",
            }}
          >
            Dead battery? We come to you.
          </div>

          <div
            style={{
              display: "flex",
              marginTop: "24px",
              fontSize: "30px",
              color: "#55606E",
            }}
          >
            Motolite delivery and installation across Mandaluyong
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: "26px",
                fontWeight: 700,
                color: "#17181B",
              }}
            >
              {BUSINESS.name} — {BUSINESS.outlet}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: "8px",
                fontSize: "22px",
                color: "#6E7885",
              }}
            >
              {FULL_ADDRESS}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              backgroundColor: "#D91F2B",
              borderRadius: "16px",
              padding: "20px 32px",
              fontSize: "38px",
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            {BUSINESS.phoneDisplay}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
