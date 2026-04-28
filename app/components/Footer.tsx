export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="brand">
              <span className="brand-mark"></span>
              <span>Trackr</span>
            </div>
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
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#how">How it works</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#">Changelog</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Made for</h5>
            <ul>
              <li>
                <a href="#">Teachers</a>
              </li>
              <li>
                <a href="#">Course creators</a>
              </li>
              <li>
                <a href="#">Therapists</a>
              </li>
              <li>
                <a href="#">Coaches</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Talk to us</h5>
            <ul>
              <li>
                <a href="#">Email</a>
              </li>
              <li>
                <a href="#">Report a bug</a>
              </li>
              <li>
                <a href="#">Feature requests</a>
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
