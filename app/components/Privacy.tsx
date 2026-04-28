export default function Privacy() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="privacy">
          <div>
            <div
              className="kicker"
              style={{
                fontFamily: "var(--font-caveat), cursive",
                fontSize: 22,
                color: "var(--marker-ink)",
                display: "inline-block",
                transform: "rotate(-1deg)",
              }}
            >
              a small but important promise
            </div>
            <h2>
              Your data <em>never leaves your laptop.</em>
            </h2>
            <p>
              No accounts. No cloud. No analytics pixels. No &ldquo;we just
              send a little something to our servers.&rdquo; Trackr stores
              everything locally, in your browser. If you uninstall, the data
              goes with it.
            </p>
            <p
              style={{
                fontFamily: "var(--font-caveat), cursive",
                fontSize: 22,
                color: "var(--marker-ink)",
                margin: 0,
                maxWidth: "none",
              }}
            >
              — and yes, that&apos;s the whole pitch.
            </p>
          </div>
          <div className="promise">
            <div className="row">
              <div className="ic">✓</div>
              <div>
                <b>Local-only by design</b>
                <span>
                  Stored in your browser. Not on any server. Not even ours.
                </span>
              </div>
            </div>
            <div className="row">
              <div className="ic">✓</div>
              <div>
                <b>No accounts, no signup</b>
                <span>
                  You install. You use. There&apos;s no email field anywhere.
                </span>
              </div>
            </div>
            <div className="row">
              <div className="ic x">✕</div>
              <div>
                <b>No tracking pixels</b>
                <span>
                  No GA, no Mixpanel, no Segment, no &ldquo;anonymous&rdquo;
                  pings.
                </span>
              </div>
            </div>
            <div className="row">
              <div className="ic x">✕</div>
              <div>
                <b>No audio or video access</b>
                <span>
                  We only see the participant list — same as you do on screen.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
