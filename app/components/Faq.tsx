export default function Faq() {
  return (
    <section id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="kicker">FAQ</div>
            <h2>Questions people ask before installing.</h2>
          </div>
          <p>
            If the answer you&apos;re looking for isn&apos;t here, email the
            maintainer — a human replies.
          </p>
        </div>

        <div className="faq-grid">
          <div>
            <details open>
              <summary>
                Is it really free? What&apos;s the catch?
                <span className="plus">+</span>
              </summary>
              <p>
                Free forever, no premium tier, no locked exports, no seat
                limits. Trackr is a side-project built by one developer — the
                only &quot;catch&quot; is that support is best-effort email.
              </p>
            </details>
            <details>
              <summary>
                Does it work on every video platform?
                <span className="plus">+</span>
              </summary>
              <p>
                Today, Trackr tracks Google Meet. Support for other calling
                tools is on the roadmap — vote for yours on the issues page.
              </p>
            </details>
            <details>
              <summary>
                Do participants know they&apos;re being tracked?
                <span className="plus">+</span>
              </summary>
              <p>
                Trackr only reads the participant list your browser already
                sees — the same names shown in the meeting UI. It doesn&apos;t
                record audio, video, or private identifiers. Even so, we
                recommend letting people know you&apos;re keeping attendance,
                same as you would in a physical room.
              </p>
            </details>
          </div>
          <div>
            <details>
              <summary>
                Can I edit attendance after the fact?
                <span className="plus">+</span>
              </summary>
              <p>
                Yes. Rename meetings, correct names, add notes, and toggle
                presence for anyone who joined on the phone. Edits live
                alongside the raw log — nothing is destructive.
              </p>
            </details>
            <details>
              <summary>
                What if I uninstall Trackr?<span className="plus">+</span>
              </summary>
              <p>
                Your data is stored in the browser&apos;s local storage, so
                uninstalling removes it. Export anything important first. A
                JSON backup option lives in the dashboard settings.
              </p>
            </details>
            <details>
              <summary>
                Works with school / enterprise accounts?
                <span className="plus">+</span>
              </summary>
              <p>
                Yes — Trackr is a client-side extension, so it inherits
                whatever account you&apos;re already signed into. No admin
                keys or OAuth scopes required.
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
