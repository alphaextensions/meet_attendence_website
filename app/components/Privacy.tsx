export default function Privacy() {
  return (
    <section id="privacy" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="privacy-strip">
          <div>
            <div
              className="kicker"
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: 11,
                color: "var(--ink-3)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              Privacy-first architecture
            </div>
            <h2>Your attendance data never leaves your browser.</h2>
            <p>
              Zero network requests. Zero accounts. Zero telemetry. Everything
              Trackr knows about your meetings lives in local storage on your
              device — and nowhere else.
            </p>
            <div className="pills">
              <span className="pill">no cloud</span>
              <span className="pill">no accounts</span>
              <span className="pill">no analytics</span>
              <span className="pill">no telemetry</span>
              <span className="pill">no tracking pixels</span>
              <span className="pill">works offline</span>
            </div>
          </div>
          <div className="net-viz" aria-label="Network log demonstration">
            <span className="log">$ monitor trackr --outbound</span>
            <br />
            <span className="log">listening on all interfaces…</span>
            <br />
            <br />
            <span className="log">[09:00:01]</span> meeting joined —{" "}
            <b>indexedDB.write</b> <span className="ok">OK</span>
            <br />
            <span className="log">[09:00:01]</span> outbound request
            ………………… <span className="ok">none</span>
            <br />
            <span className="log">[09:04:23]</span> late arrival stored
            ………………… <span className="ok">local</span>
            <br />
            <span className="log">[09:24:00]</span> export.csv generated
            …………… <span className="ok">local</span>
            <br />
            <span className="log">[09:24:00]</span> outbound request
            ………………… <span className="ok">none</span>
            <br />
            <br />
            <span className="log">— 24 min elapsed, </span>
            <b>0 bytes</b>
            <span className="log"> sent to any server —</span>
          </div>
        </div>
      </div>
    </section>
  );
}
