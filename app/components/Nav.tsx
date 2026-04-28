export default function Nav() {
  return (
    <nav>
      <div className="wrap nav-row">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true"></span>
          <span>Trackr</span>
        </div>
        <div className="nav-links">
          <a href="#who">Who it&apos;s for</a>
          <a href="#how">How it works</a>
          <a href="#features">What you get</a>
          <a href="#stories">Stories</a>
          <a href="#faq">FAQ</a>
        </div>
        <a
          className="btn btn-marker"
          href="https://chromewebstore.google.com/detail/trackr-meet-attendance-tr/kpoenffbfhbnabeibidmmiagjmopeajk"
          target="_blank"
          rel="noopener noreferrer"
        >
          Add to Chrome — free
        </a>
      </div>
    </nav>
  );
}
