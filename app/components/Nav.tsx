export default function Nav() {
  return (
    <nav>
      <div className="wrap nav-row">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true"></span>
          <span>Trackr</span>
        </div>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#exports">Exports</a>
          <a href="#privacy">Privacy</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="nav-cta">
          <a className="btn btn-ghost" href="#docs">Docs</a>
          <a
            className="btn btn-primary"
            href="https://chromewebstore.google.com/detail/trackr-meet-attendance-tr/kpoenffbfhbnabeibidmmiagjmopeajk"
            target="_blank"
            rel="noopener noreferrer"
          >
            Add to browser <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
