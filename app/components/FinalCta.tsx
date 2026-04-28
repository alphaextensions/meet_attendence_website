export default function FinalCta() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="final">
          <span className="scribble-arrow">↓ ↓ ↓</span>
          <h2>
            Stop chasing names. <em>Start noticing people.</em>
          </h2>
          <p>
            Install Trackr once. Run your meetings the way you always have.
            The roster takes care of itself.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
              position: "relative",
            }}
          >
            <a
              className="btn btn-marker"
              href="https://chromewebstore.google.com/detail/trackr-meet-attendance-tr/kpoenffbfhbnabeibidmmiagjmopeajk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to Chrome — free →
            </a>
            <a
              className="btn"
              style={{
                border: "1.5px solid var(--cream)",
                color: "var(--cream)",
              }}
              href="#how"
            >
              See a sample report
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
