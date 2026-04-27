export default function FinalCta() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="final">
          <h2>Stop taking attendance manually.</h2>
          <p>
            Install Trackr and let every meeting document itself. The next
            time someone asks who showed up, you&apos;ll already have the
            answer.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <a
              className="btn btn-primary"
              href="https://chromewebstore.google.com/detail/trackr-meet-attendance-tr/kpoenffbfhbnabeibidmmiagjmopeajk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to browser <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost" href="#docs">
              Read the docs
            </a>
          </div>
          <div className="sub">
            FREE FOREVER · NO ACCOUNT · v3.3.0 · 131 KB
          </div>
        </div>
      </div>
    </section>
  );
}
