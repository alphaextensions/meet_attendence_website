import Link from "next/link";
import { CHROME_URL } from "../lib/site";

export default function Nav() {
  return (
    <nav>
      <div className="wrap nav-row">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true"></span>
          <span>Trackr</span>
        </Link>
        <div className="nav-links">
          <a href="/#who">Who it&apos;s for</a>
          <a href="/#how">How it works</a>
          <a href="/#features">What you get</a>
          <Link href="/blog">Blog</Link>
          <a href="/#faq">FAQ</a>
        </div>
        <a
          className="btn btn-marker"
          href={CHROME_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Add to Chrome — free
        </a>
      </div>
    </nav>
  );
}
