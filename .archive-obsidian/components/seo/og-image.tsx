import { ImageResponse } from "next/og";
import { BUSINESS, FULL_ADDRESS } from "@/data/business";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";
export const OG_ALT =
  "Motolite Mandaluyong FGR Barangka Outlet — 24/7 car battery delivery and installation, call 0921 286 1591";

/**
 * Shared social card renderer for both the OpenGraph and Twitter routes.
 *
 * Rendered by Satori, which supports a deliberately small CSS subset: every
 * element with multiple children needs an explicit `display: flex`, and only
 * absolute units are safe. Keep this layout simple.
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
          backgroundColor: "#121212",
          padding: "64px",
          position: "relative",
        }}
      >
        {/* Brand accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "12px",
            display: "flex",
            backgroundColor: "#D91F2B",
          }}
        />

        {/* Ambient glow */}
        <div
          style={{
            position: "absolute",
            top: "-160px",
            right: "-160px",
            width: "520px",
            height: "520px",
            display: "flex",
            borderRadius: "260px",
            backgroundColor: "#D91F2B",
            opacity: 0.22,
          }}
        />

        {/* Live status */}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: "18px",
              height: "18px",
              display: "flex",
              borderRadius: "9px",
              backgroundColor: "#16A34A",
              marginRight: "14px",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              fontWeight: 700,
              color: "#16A34A",
              letterSpacing: "2px",
            }}
          >
            24/7 DISPATCH ACTIVE
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "82px",
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.05,
              letterSpacing: "-2px",
            }}
          >
            Car Battery Delivery
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "82px",
              fontWeight: 800,
              color: "#D91F2B",
              lineHeight: 1.05,
              letterSpacing: "-2px",
            }}
          >
            in Mandaluyong
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "20px",
              fontSize: "30px",
              color: "rgba(255,255,255,0.72)",
            }}
          >
            Free on-site installation · Diagnostic check · Trade-in savings
          </div>
        </div>

        {/* Contact footer */}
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
                fontSize: "22px",
                fontWeight: 700,
                color: "#F5A623",
                letterSpacing: "3px",
              }}
            >
              {BUSINESS.outlet.toUpperCase()}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: "8px",
                fontSize: "24px",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              {FULL_ADDRESS}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              backgroundColor: "#D91F2B",
              borderRadius: "18px",
              padding: "18px 28px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "18px",
                fontWeight: 700,
                color: "rgba(255,255,255,0.85)",
                letterSpacing: "2px",
              }}
            >
              CALL DISPATCH
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "40px",
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              {BUSINESS.phoneDisplay}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
