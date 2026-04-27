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
            <p className="foot-tag">
              Automatic attendance for video meetings. Built for teachers, team
              leads, and anyone who keeps a roster.
            </p>
          </div>
          <div>
            <h5>Product</h5>
            <ul>
              <li>
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#exports">Exports</a>
              </li>
              <li>
                <a href="#privacy">Privacy</a>
              </li>
              <li>
                <a href="#">Changelog</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Resources</h5>
            <ul>
              <li>
                <a href="#">Docs</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#">Issues</a>
              </li>
              <li>
                <a href="#">Roadmap</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>Contact</h5>
            <ul>
              <li>
                <a href="#">Email support</a>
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
          <span>© 2026 Trackr · independent project</span>
          <span>v3.3.0 · APR 22 2026</span>
        </div>
      </div>
    </footer>
  );
}
