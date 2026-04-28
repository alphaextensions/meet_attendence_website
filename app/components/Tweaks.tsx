"use client";

import { useEffect, useState } from "react";

type Mood = "cream" | "paper" | "dusk";
type Hand = "on" | "off";

const accents = [
  { hue: 45, swatch: "oklch(0.68 0.19 45)", title: "marker orange" },
  { hue: 235, swatch: "oklch(0.7 0.13 235)", title: "sky blue" },
  { hue: 145, swatch: "oklch(0.66 0.14 145)", title: "sage" },
  { hue: 345, swatch: "oklch(0.72 0.14 345)", title: "rose" },
  { hue: 280, swatch: "oklch(0.6 0.16 280)", title: "ink violet" },
];

export default function Tweaks() {
  const [open, setOpen] = useState(false);
  const [accent, setAccent] = useState(45);
  const [mood, setMood] = useState<Mood>("cream");
  const [hand, setHand] = useState<Hand>("on");

  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--marker", `oklch(0.68 0.18 ${accent})`);
    r.setProperty("--marker-ink", `oklch(0.42 0.16 ${accent})`);
    r.setProperty("--marker-wash", `oklch(0.94 0.05 ${accent})`);

    if (mood === "paper") {
      r.setProperty("--cream", "oklch(0.985 0.005 85)");
      r.setProperty("--cream-2", "oklch(0.96 0.008 85)");
      r.setProperty("--paper", "oklch(1 0 0)");
      r.setProperty("--ink", "oklch(0.2 0.01 50)");
    } else if (mood === "dusk") {
      r.setProperty("--cream", "oklch(0.92 0.02 60)");
      r.setProperty("--cream-2", "oklch(0.88 0.025 55)");
      r.setProperty("--paper", "oklch(0.97 0.018 70)");
      r.setProperty("--ink", "oklch(0.28 0.04 30)");
    } else {
      r.setProperty("--cream", "oklch(0.97 0.018 85)");
      r.setProperty("--cream-2", "oklch(0.94 0.025 80)");
      r.setProperty("--paper", "oklch(0.99 0.012 85)");
      r.setProperty("--ink", "oklch(0.24 0.025 50)");
    }

    document.body.classList.toggle("calm", hand === "off");
  }, [accent, mood, hand]);

  if (!open) {
    return (
      <button
        id="tweaks-toggle"
        aria-label="Open tweaks"
        onClick={() => setOpen(true)}
      >
        ✎
      </button>
    );
  }

  return (
    <div id="tweaks" aria-hidden="false">
      <h6>
        Tweaks <span className="tag">live</span>
        <button
          className="close"
          aria-label="Close tweaks"
          onClick={() => setOpen(false)}
        >
          ×
        </button>
      </h6>
      <div className="grp">
        <div className="lbl">Accent feel</div>
        <div className="swatches">
          {accents.map((a) => (
            <button
              key={a.hue}
              className={`sw${accent === a.hue ? " on" : ""}`}
              style={{ background: a.swatch }}
              title={a.title}
              onClick={() => setAccent(a.hue)}
              aria-label={a.title}
            />
          ))}
        </div>
      </div>
      <div className="grp">
        <div className="lbl">Mood</div>
        <div className="toggle-row">
          {(["cream", "paper", "dusk"] as Mood[]).map((m) => (
            <button
              key={m}
              className={`toggle${mood === m ? " on" : ""}`}
              onClick={() => setMood(m)}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="grp">
        <div className="lbl">Hand-drawn bits</div>
        <div className="toggle-row">
          <button
            className={`toggle${hand === "on" ? " on" : ""}`}
            onClick={() => setHand("on")}
          >
            On
          </button>
          <button
            className={`toggle${hand === "off" ? " on" : ""}`}
            onClick={() => setHand("off")}
          >
            Calm
          </button>
        </div>
      </div>
    </div>
  );
}
