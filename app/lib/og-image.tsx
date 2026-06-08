import type { ReactElement } from "react";

// Shared 1200×630 social-preview artwork, rendered by next/og for both the
// Open Graph and Twitter image routes. Built with flexbox only (the subset
// Satori supports), system serif fonts, and ASCII-only text so it never needs
// to fetch a glyph font at build time (the build runs offline).

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const cream = "#F4EEDF";
const paper = "#FCFAF2";
const ink = "#39322A";
const ink2 = "#5F564A";
const marker = "#CF6E2E";
const markerInk = "#A5511E";
const lemon = "#F0DE7B";

function Row({
  name,
  meta,
  color,
}: {
  name: string;
  meta: string;
  color: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "12px 0",
        borderBottom: "1px dashed #D9CFB8",
      }}
    >
      <div
        style={{
          display: "flex",
          width: 28,
          height: 28,
          borderRadius: 7,
          border: `2px solid ${ink}`,
          background: color,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 26, color: ink, fontWeight: 600 }}>
          {name}
        </span>
        <span style={{ fontSize: 18, color: ink2 }}>{meta}</span>
      </div>
    </div>
  );
}

export function OgImage(): ReactElement {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: cream,
        backgroundImage:
          "radial-gradient(circle at 18% 12%, rgba(207,110,46,0.16), transparent 45%), radial-gradient(circle at 88% 82%, rgba(90,168,214,0.16), transparent 50%)",
        padding: 64,
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      <div style={{ display: "flex", width: "100%", gap: 56 }}>
        {/* Left: message */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 600,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                width: 46,
                height: 46,
                background: marker,
                borderRadius: 24,
                border: `2px solid ${ink}`,
                alignItems: "center",
                justifyContent: "center",
                color: cream,
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              T
            </div>
            <span style={{ fontSize: 30, fontWeight: 700, color: ink }}>
              Trackr
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 72, lineHeight: 1.04, color: ink }}>
              Finally, attendance
            </div>
            <div
              style={{
                fontSize: 72,
                lineHeight: 1.04,
                color: markerInk,
                fontStyle: "italic",
              }}
            >
              takes itself.
            </div>
            <div style={{ display: "flex", fontSize: 28, color: ink2, marginTop: 22 }}>
              Free Google Meet attendance tracker. Joins, leaves, late arrivals,
              one-click export.
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "flex",
                background: ink,
                color: cream,
                fontSize: 24,
                padding: "12px 22px",
                borderRadius: 100,
              }}
            >
              Add to Chrome, free
            </div>
            <span style={{ fontSize: 24, color: ink2 }}>newbigtools.com</span>
          </div>
        </div>

        {/* Right: clipboard */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            background: paper,
            border: `2px solid ${ink}`,
            borderRadius: 10,
            padding: "28px 28px",
            boxShadow: `8px 8px 0 ${ink}`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              borderBottom: `2px solid ${ink}`,
              paddingBottom: 12,
              marginBottom: 6,
            }}
          >
            <span style={{ fontSize: 32, color: ink }}>Tuesday Cohort</span>
            <span style={{ fontSize: 22, color: markerInk }}>Apr 22</span>
          </div>
          <Row name="Maya Patel" meta="on time" color="#D7EBD7" />
          <Row name="Sofia Reyes" meta="4 mins late, again" color={lemon} />
          <Row name="Amir Khalil" meta="full session" color="#D7EBD7" />
          <Row name="Olivia Tan" meta="no-show" color="#F2D9D5" />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 14,
              paddingTop: 12,
              borderTop: `2px solid ${ink}`,
            }}
          >
            <span style={{ fontSize: 24, color: ink }}>5 of 6 here</span>
            <span
              style={{
                display: "flex",
                fontSize: 22,
                color: markerInk,
                background: "#F7E7D6",
                border: `2px solid ${marker}`,
                borderRadius: 100,
                padding: "2px 14px",
              }}
            >
              83 percent
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
