"use client";

import { useEffect, useState } from "react";

function formatTime(t: number) {
  const h = String(Math.floor(t / 3600)).padStart(2, "0");
  const m = String(Math.floor((t % 3600) / 60)).padStart(2, "0");
  const s = String(t % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default function Hero() {
  const [elapsed, setElapsed] = useState(23 * 60 + 41);

  useEffect(() => {
    const id = setInterval(() => setElapsed((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow">
            <span className="dot"></span>v3.3 · no account · free forever
          </span>
          <h1>
            Meet attendance, <em>tracked the second you join.</em>
          </h1>
          <p className="lede">
            Trackr quietly logs every join, leave, rejoin and late arrival in
            your video meetings — then hands you a clean report in five formats.
            No accounts, no cloud, no setup.
          </p>
          <div className="hero-cta">
            <a
              className="btn btn-primary"
              href="https://chromewebstore.google.com/detail/trackr-meet-attendance-tr/kpoenffbfhbnabeibidmmiagjmopeajk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to browser <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost" href="#how">
              See a sample report
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <span className="check">✓</span> 100% free
            </span>
            <span>
              <span className="check">✓</span> Works offline
            </span>
            <span>
              <span className="check">✓</span> 17 languages
            </span>
          </div>
        </div>

        <div className="mock-wrap">
          <div className="mock-scene" id="heroMock">
            <div className="mock-chrome">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="url">meet.google.com/abc-defg-hij</span>
            </div>
            <div className="mock-body">
              <div className="mock-meet" aria-label="Video call placeholder">
                <div className="tile spk">
                  <span className="name">Amara O.</span>
                </div>
                <div className="tile">
                  <span className="name">Dev K.</span>
                </div>
                <div className="tile">
                  <span className="name">Priya S.</span>
                </div>
                <div className="tile">
                  <span className="name">Marcus T.</span>
                </div>
                <div className="tile">
                  <span className="name">Hana R.</span>
                </div>
                <div className="tile">
                  <span className="name">Lev W.</span>
                </div>
              </div>
              <div className="panel">
                <div className="panel-head">
                  <div className="title">
                    Trackr <small>· Monday Standup</small>
                  </div>
                  <div className="panel-tabs">
                    <span className="on">Attendance</span>
                    <span>Chat</span>
                  </div>
                </div>
                <div className="live-bar">
                  <span className="rec">RECORDING</span>
                  <span className="elapsed">{formatTime(elapsed)}</span>
                </div>
                <div className="roster">
                  <div className="row">
                    <div className="avi">AO</div>
                    <div className="who">
                      <span className="name">Amara Okonkwo</span>
                      <span className="chip ok">Present</span>
                    </div>
                    <div className="meta">
                      <b>23:41</b>
                      <br />
                      joined 09:00
                    </div>
                  </div>
                  <div className="row">
                    <div className="avi">DK</div>
                    <div className="who">
                      <span className="name">Dev Kapoor</span>
                      <span className="chip ok">Present</span>
                    </div>
                    <div className="meta">
                      <b>23:41</b>
                      <br />
                      joined 09:00
                    </div>
                  </div>
                  <div className="row">
                    <div className="avi">PS</div>
                    <div className="who">
                      <span className="name">Priya Sharma</span>
                      <span className="chip late">Late 4m</span>
                    </div>
                    <div className="meta">
                      <b>19:38</b>
                      <br />
                      joined 09:04
                    </div>
                  </div>
                  <div className="row">
                    <div className="avi">MT</div>
                    <div className="who">
                      <span className="name">Marcus Tan</span>
                      <span className="chip ok">Present</span>
                    </div>
                    <div className="meta">
                      <b>23:12</b>
                      <br />
                      rejoined ×1
                    </div>
                  </div>
                  <div className="row">
                    <div className="avi">HR</div>
                    <div className="who">
                      <span className="name">Hana Rahman</span>
                      <span className="chip left">Left</span>
                    </div>
                    <div className="meta">
                      <b>14:02</b>
                      <br />
                      left 09:14
                    </div>
                  </div>
                  <div className="row">
                    <div className="avi" style={{ color: "var(--danger)" }}>
                      FF
                    </div>
                    <div className="who">
                      <span
                        className="name"
                        style={{ color: "var(--ink-3)" }}
                      >
                        Fireflies.ai Notetaker
                      </span>
                      <span className="chip bot">Bot · filtered</span>
                    </div>
                    <div className="meta">—</div>
                  </div>
                </div>
                <div className="panel-foot">
                  <span>6 present · 1 absent</span>
                  <span className="export">Export ↓</span>
                </div>
              </div>
            </div>
          </div>

          <div className="float-note" aria-hidden="true">
            <div>
              <div style={{ color: "var(--ink-3)", fontSize: 10 }}>
                ATTENDANCE
              </div>
              <b>88%</b>
            </div>
            <div className="bar">
              <i></i>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap proof">
        <div className="proof-label">
          Built for people who actually need the numbers
        </div>
        <div className="proof-row">
          <div className="slot">TEACHERS</div>
          <div className="slot">TEAM LEADS</div>
          <div className="slot">HR / PEOPLE</div>
          <div className="slot">PROFESSORS</div>
          <div className="slot">TRAINING</div>
          <div className="slot">PMO</div>
        </div>
      </div>
    </header>
  );
}
