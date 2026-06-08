import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark"></span>
              <span>Trackr</span>
            </Link>
            <p
              style={{
                color: "var(--ink-2)",
                margin: "14px 0 0",
                maxWidth: "32ch",
              }}
            >
              A small, quiet attendance tool for the people who do the
              showing-up work.
            </p>
          </div>
          <div>
            <h5>Product</h5>
            <ul>
              <li>
                <a href="/#features">Features</a>
              </li>
              <li>
                <a href="/#how">How it works</a>
              </li>
              <li>
                <Link href="/google-meet-attendance-tracker-chrome-extension">
                  Chrome extension
                </Link>
              </li>
              <li>
                <a href="/#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Made for</h5>
            <ul>
              <li>
                <Link href="/google-meet-attendance-for-teachers">Teachers</Link>
              </li>
              <li>
                <Link href="/for-course-creators">Course creators</Link>
              </li>
              <li>
                <Link href="/for-therapists">Therapists</Link>
              </li>
              <li>
                <Link href="/for-coaches">Coaches</Link>
              </li>
              <li>
                <Link href="/for-team-leads">Team leads</Link>
              </li>
            </ul>
          </div>
          <div>
            <h5>Learn</h5>
            <ul>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li>
                <Link href="/blog/how-to-track-attendance-in-google-meet">
                  Track Meet attendance
                </Link>
              </li>
              <li>
                <Link href="/blog/meeting-attendance-sheet-template">
                  Free attendance sheet
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bar">
          <span>© 2026 Trackr — a small good thing</span>
          <span>made with care · v3.3</span>
        </div>
      </div>
    </footer>
  );
}
