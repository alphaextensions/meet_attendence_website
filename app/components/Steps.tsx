export default function Steps() {
  return (
    <section id="how">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="kicker">Three steps · under 30 seconds</div>
            <h2>Install once. Forget it exists.</h2>
          </div>
          <p>
            Trackr runs quietly in the background of every meeting. The only
            time you open it is when someone asks who showed up.
          </p>
        </div>
        <div className="steps">
          <div className="step">
            <div className="num">01 / INSTALL</div>
            <h3>Add Trackr to your browser</h3>
            <p>
              One click from the store. No sign-up, no workspace setup, no
              admin approval.
            </p>
            <div className="visual">
              <div className="line">
                <b>trackr.crx</b>
                <span>131 KB</span>
              </div>
              <div className="line">
                <span>permissions</span>
                <span className="t">meet.google.com</span>
              </div>
              <div className="line">
                <span>status</span>
                <span className="t">● active</span>
              </div>
              <div className="line">
                <span>account</span>
                <span>—</span>
              </div>
            </div>
          </div>
          <div className="step">
            <div className="num">02 / JOIN</div>
            <h3>Start your meeting normally</h3>
            <p>
              Trackr stamps every join, leave, rejoin and chat message the
              instant it happens.
            </p>
            <div className="visual">
              <div className="line">
                <span>09:00:00</span>
                <b>Amara joined</b>
              </div>
              <div className="line">
                <span>09:00:12</span>
                <b>Dev joined</b>
              </div>
              <div className="line">
                <span>09:04:23</span>
                <span className="t">Priya joined (late)</span>
              </div>
              <div className="line">
                <span>09:14:02</span>
                <span>Hana left</span>
              </div>
              <div className="line">
                <span>09:16:41</span>
                <span>Marcus rejoined</span>
              </div>
            </div>
          </div>
          <div className="step">
            <div className="num">03 / EXPORT</div>
            <h3>Hand over the report</h3>
            <p>CSV, PDF, Excel, Sheets or email — pick a format, click once, done.</p>
            <div className="visual">
              <div className="line">
                <b>standup_2026-04-22.csv</b>
                <span>→</span>
              </div>
              <div className="line">
                <b>standup_2026-04-22.pdf</b>
                <span>→</span>
              </div>
              <div className="line">
                <b>standup_2026-04-22.xls</b>
                <span>→</span>
              </div>
              <div className="line">
                <span>→ Google Sheets</span>
                <span className="t">open</span>
              </div>
              <div className="line">
                <span>→ Email</span>
                <span className="t">send</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
