"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "paper" | "ink";
type Density = "cozy" | "compact";

const accents = [145, 230, 280, 25, 55] as const;
type Accent = (typeof accents)[number];

export default function Tweaks() {
  const [open, setOpen] = useState(false);
  const [accent, setAccent] = useState<Accent>(145);
  const [theme, setTheme] = useState<Theme>("light");
  const [density, setDensity] = useState<Density>("cozy");

  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--accent", `oklch(0.62 0.17 ${accent})`);
    r.setProperty("--accent-ink", `oklch(0.3 0.09 ${accent})`);
    r.setProperty("--accent-wash", `oklch(0.95 0.04 ${accent})`);

    if (theme === "paper") {
      r.setProperty("--bg", "oklch(0.96 0.015 80)");
      r.setProperty("--panel", "oklch(0.99 0.008 80)");
      r.setProperty("--ink", "oklch(0.22 0.02 55)");
      r.setProperty("--ink-2", "oklch(0.38 0.01 260)");
      r.setProperty("--ink-3", "oklch(0.55 0.01 260)");
      r.setProperty("--line", "oklch(0.88 0.015 80)");
      r.setProperty("--line-2", "oklch(0.92 0.01 80)");
    } else if (theme === "ink") {
      r.setProperty("--bg", "oklch(0.16 0.01 260)");
      r.setProperty("--panel", "oklch(0.2 0.01 260)");
      r.setProperty("--ink", "oklch(0.95 0.005 260)");
      r.setProperty("--ink-2", "oklch(0.78 0.005 260)");
      r.setProperty("--ink-3", "oklch(0.6 0.005 260)");
      r.setProperty("--line", "oklch(0.3 0.01 260)");
      r.setProperty("--line-2", "oklch(0.26 0.01 260)");
    } else {
      r.setProperty("--bg", "oklch(0.985 0.005 95)");
      r.setProperty("--panel", "oklch(1 0 0)");
      r.setProperty("--ink", "oklch(0.2 0.01 260)");
      r.setProperty("--ink-2", "oklch(0.38 0.01 260)");
      r.setProperty("--ink-3", "oklch(0.55 0.01 260)");
      r.setProperty("--line", "oklch(0.9 0.008 260)");
      r.setProperty("--line-2", "oklch(0.94 0.006 260)");
    }

    r.setProperty("--pad", density === "compact" ? "64px" : "96px");
  }, [accent, theme, density]);

  if (!open) {
    return (
      <button
        id="tweaks-toggle"
        aria-label="Open theme tweaks"
        onClick={() => setOpen(true)}
      >
        ◐
      </button>
    );
  }

  return (
    <div id="tweaks" aria-hidden="false">
      <h6>
        Tweaks <b>live</b>
        <button
          onClick={() => setOpen(false)}
          aria-label="Close"
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "var(--ink-3)",
            padding: 0,
            fontSize: 14,
          }}
        >
          ×
        </button>
      </h6>
      <div className="grp">
        <div className="lbl">
          <span>Accent hue</span>
        </div>
        <div className="swatches">
          {accents.map((h) => (
            <button
              key={h}
              className={`sw${accent === h ? " on" : ""}`}
              style={{
                background:
                  h === 25
                    ? "oklch(0.65 0.18 25)"
                    : h === 55
                    ? "oklch(0.74 0.15 80)"
                    : `oklch(0.62 0.17 ${h})`,
              }}
              onClick={() => setAccent(h)}
              aria-label={`accent ${h}`}
            />
          ))}
        </div>
      </div>
      <div className="grp">
        <div className="lbl">
          <span>Theme</span>
        </div>
        <div className="toggle-row">
          {(["light", "paper", "ink"] as Theme[]).map((t) => (
            <button
              key={t}
              className={`toggle${theme === t ? " on" : ""}`}
              onClick={() => setTheme(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="grp">
        <div className="lbl">
          <span>Density</span>
        </div>
        <div className="toggle-row">
          {(["cozy", "compact"] as Density[]).map((d) => (
            <button
              key={d}
              className={`toggle${density === d ? " on" : ""}`}
              onClick={() => setDensity(d)}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
