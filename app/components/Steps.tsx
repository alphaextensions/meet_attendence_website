export default function Steps() {
  return (
    <section id="how" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">three steps · about 30 seconds</div>
          <h2>
            It&apos;s almost <em>too easy.</em>
          </h2>
          <p>
            No accounts. No setup. No &ldquo;ask IT first.&rdquo; You install
            it, you forget it&apos;s there, and the data just appears.
          </p>
        </div>

        <div className="how-grid">
          <div className="step">
            <div className="badge">i</div>
            <span className="arrow-text">→ then</span>
            <h3>Install</h3>
            <p>
              One click from the Chrome store. No login, no email, no
              permissions to argue about.
            </p>
          </div>
          <div className="step">
            <div className="badge">ii</div>
            <span className="arrow-text">→ then</span>
            <h3>Just teach</h3>
            <p>
              Open Meet like you always do. Trackr quietly logs every join,
              leave, rejoin and late arrival.
            </p>
          </div>
          <div className="step">
            <div className="badge">iii</div>
            <h3>Hand it over</h3>
            <p>
              When someone asks who showed up, click once and pick a format.
              CSV, PDF, Sheets — your choice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
