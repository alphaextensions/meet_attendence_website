import type { ReactElement } from "react";
import { ogSize, ogContentType } from "./og-image";

// Parameterized 1200×630 share card for blog posts. ASCII-only text and
// flexbox-only layout so next/og never needs to fetch a glyph font offline.

export { ogSize, ogContentType };

const cream = "#F4EEDF";
const paper = "#FCFAF2";
const ink = "#39322A";
const ink2 = "#5F564A";
const marker = "#CF6E2E";
const markerInk = "#A5511E";

const accents: Record<string, string> = {
  marker: "rgba(207,110,46,0.18)",
  sky: "rgba(90,168,214,0.18)",
  leaf: "rgba(91,165,111,0.18)",
  rose: "rgba(194,91,78,0.16)",
  lemon: "rgba(240,222,123,0.30)",
};

export function PostOgImage({
  kicker,
  title,
  accent = "marker",
}: {
  kicker: string;
  title: string;
  accent?: string;
}): ReactElement {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: cream,
        backgroundImage: `radial-gradient(circle at 14% 16%, ${
          accents[accent] ?? accents.marker
        }, transparent 46%), radial-gradient(circle at 92% 88%, rgba(90,168,214,0.14), transparent 52%)`,
        padding: 72,
        fontFamily: "Georgia, 'Times New Roman', serif",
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
        <span style={{ fontSize: 28, fontWeight: 700, color: ink }}>
          Trackr
        </span>
        <span style={{ fontSize: 24, color: ink2 }}>/ {kicker}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 60, lineHeight: 1.08, color: ink }}>
          {title}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            background: paper,
            border: `2px solid ${ink}`,
            borderRadius: 100,
            padding: "8px 20px",
            fontSize: 22,
            color: markerInk,
          }}
        >
          Free Google Meet attendance tracker
        </div>
        <span style={{ fontSize: 22, color: ink2 }}>newbigtools.com</span>
      </div>
    </div>
  );
}
