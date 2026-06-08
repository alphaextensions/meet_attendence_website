import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import CtaBand from "../components/CtaBand";
import RelatedPosts from "../components/RelatedPosts";
import JsonLd from "../components/JsonLd";
import { CHROME_URL } from "../lib/site";
import { landingPages } from "../lib/content";
import {
  breadcrumbSchema,
  faqPageSchema,
  softwareApplicationSchema,
} from "../lib/schema";
import type { FaqItem } from "../lib/faq";

const meta = landingPages.find(
  (p) => p.path === "/google-meet-attendance-tracker-chrome-extension"
)!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: { title: meta.title, description: meta.description, url: meta.path },
};

const faq: FaqItem[] = [
  {
    q: "Is the Google Meet attendance tracker Chrome extension really free?",
    a: "Yes — it's free to install and free to use, with no trial clock and no per-seat charge. Trackr started as a side-project by one developer who was tired of taking roll by hand, and it stays free for meetings of any size.",
  },
  {
    q: "Does the extension send my attendance data anywhere?",
    a: "No. Everything Trackr captures stays in your browser's local storage on your own machine. It never uploads names, join times, or meeting details to a server, which is why it has no account and no sign-up.",
  },
  {
    q: "Which browsers does it work in?",
    a: "It runs in any Chromium-based browser: Google Chrome, Microsoft Edge, Brave, Arc, Opera, and Vivaldi. Install it from the Chrome Web Store and it works the same in all of them.",
  },
  {
    q: "Do I have to do anything during the meeting?",
    a: "No. Once installed, Trackr watches the Google Meet participant panel automatically — checking people off as they join, noting when they leave, rejoin, or arrive late. You only touch it afterwards to rename the meeting and export.",
  },
];

export default function ChromeExtensionLanding() {
  return (
    <>
      <JsonLd
        schemas={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Chrome extension", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Chrome extension" }]}
      />

      <header className="subhero">
        <div className="wrap">
          <span className="eyebrow">free · chrome web store</span>
          <h1>{meta.heading}</h1>
          <p className="lede">
            The{" "}
            <strong>
              Google Meet attendance tracker Chrome extension
            </strong>{" "}
            does one job and does it cleanly: install it once, and every Google
            Meet you open is tracked automatically — who joined, who left, who
            arrived late, who rejoined — with a one-click export when the call
            ends. No sign-up, no account, no data ever leaving your browser.
          </p>
          <div className="hero-cta" style={{ marginTop: 24 }}>
            <a
              className="btn btn-marker"
              href={CHROME_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to Chrome — free →
            </a>
            <a className="btn btn-ghost" href="#install">
              How to install
            </a>
          </div>
        </div>
      </header>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap lp-grid">
          <div>
            <h2 style={{ marginTop: 0 }}>
              Exactly what the extension <em>does</em>
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
              No dashboards to configure and nothing to learn. Trackr reads the
              participant panel you already see and turns it into a clean
              record.
            </p>
            <ul className="lp-points">
              <li>
                <span className="pt-ic">✓</span>
                <div>
                  <b>Auto-tracks every participant</b>
                  <span>
                    Names check themselves off the moment people join — no
                    manual roster, no screenshots.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">!</span>
                <div>
                  <b>Captures joins, leaves &amp; late arrivals</b>
                  <span>
                    Records the exact time each person joined and left, and
                    flags anyone who showed up after your threshold.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">↻</span>
                <div>
                  <b>Counts rejoins, not just first joins</b>
                  <span>
                    If someone drops and comes back, Trackr logs both — so total
                    time in the call is accurate.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">▤</span>
                <div>
                  <b>Export to CSV, Sheets or PDF</b>
                  <span>
                    One click turns any meeting into a clean attendance file —
                    plus weekly summaries across your history.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div style={{ position: "relative" }}>
            <div className="clipboard" style={{ transform: "rotate(1.2deg)" }}>
              <div className="clip-head">
                <div className="title">Tuesday Cohort</div>
                <div className="date">Tue · 6pm</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Amir Khan <small>full call</small>
                </div>
                <div className="clip-time">6:00</div>
              </div>
              <div className="clip-row">
                <div className="tick late"></div>
                <div className="clip-name">
                  Grace Lee <small>joined late</small>
                </div>
                <div className="clip-time late">6:07</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Diego Marín <small>rejoined 2×</small>
                </div>
                <div className="clip-time">6:01</div>
              </div>
              <div className="clip-row">
                <div className="tick absent"></div>
                <div
                  className="clip-name"
                  style={{ opacity: 0.7, textDecoration: "line-through" }}
                >
                  Priya Nair
                </div>
                <div className="clip-time absent">absent</div>
              </div>
              <div className="clip-foot">
                <span>18 of 20 here</span>
                <span className="pill">Export →</span>
              </div>
            </div>
            <div className="sticky">
              Stored on
              <br />
              this device
              <br />
              only 🔒
            </div>
          </div>
        </div>
      </section>

      <section id="install" style={{ paddingTop: 24 }}>
        <div className="wrap article-wrap prose">
          <h2>How to install the extension</h2>
          <ol>
            <li>
              Open the{" "}
              <a href={CHROME_URL} target="_blank" rel="noopener noreferrer">
                Trackr listing on the Chrome Web Store
              </a>{" "}
              and click <strong>Add to Chrome</strong>, then confirm.
            </li>
            <li>
              Start or join a Google Meet as you normally would — Trackr begins
              tracking the participant panel on its own.
            </li>
            <li>
              When the call ends, open Trackr to rename the meeting
              (&ldquo;abc-defg-hij&rdquo; → &ldquo;Tuesday Cohort&rdquo;), fix
              any nicknames, and export to CSV, Google Sheets, or PDF.
            </li>
          </ol>
          <div className="tip leaf">
            <span className="tip-ic">tip</span>
            <p>
              Pin Trackr to your toolbar after installing so the attendance
              count is one click away during every call — handy for quickly
              checking who&apos;s still in the room.
            </p>
          </div>

          <h2>What data it captures</h2>
          <p>
            Trackr only reads the participant list that everyone in the meeting
            can already see. For each person it records:
          </p>
          <ul>
            <li>
              <strong>Join time</strong> — the moment they entered the call.
            </li>
            <li>
              <strong>Leave time</strong> — when they dropped or left, including
              early departures.
            </li>
            <li>
              <strong>Late flag</strong> — whether they arrived after your
              chosen threshold.
            </li>
            <li>
              <strong>Rejoins</strong> — each time someone reconnects, so total
              time in the call stays accurate.
            </li>
          </ul>
          <p>
            That&apos;s it. No audio, no video, no chat contents, no email
            addresses — just attendance.
          </p>

          <h2>Privacy: local-only, no account</h2>
          <p>
            Everything the extension captures lives in your browser&apos;s local
            storage on your own computer. Trackr has no server to send data to,
            so there&apos;s no sign-up, no login, and nothing in the cloud. If
            you want a portable copy there&apos;s a one-click JSON backup in
            settings; uninstalling clears the local data, so export anything you
            need first.
          </p>

          <h2>Supported browsers</h2>
          <p>
            Trackr is a Chromium extension, so it works anywhere the Chrome Web
            Store does: <strong>Google Chrome</strong>,{" "}
            <strong>Microsoft Edge</strong>, <strong>Brave</strong>, and other{" "}
            <strong>Chromium-based browsers</strong> like Arc, Opera, and
            Vivaldi. Install once from the store and the experience is identical
            across all of them.
          </p>

          <h2>Trackr vs. the alternatives</h2>
          <table className="compare">
            <thead>
              <tr>
                <th>&nbsp;</th>
                <th>Trackr extension</th>
                <th>Manual</th>
                <th>Built-in report</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b>Works on free Google accounts</b>
                </td>
                <td className="yes">Yes</td>
                <td className="yes">Yes</td>
                <td className="no">No</td>
              </tr>
              <tr>
                <td>
                  <b>Automatic — no manual step</b>
                </td>
                <td className="yes">Yes</td>
                <td className="no">No</td>
                <td className="yes">Yes</td>
              </tr>
              <tr>
                <td>
                  <b>Late &amp; rejoin tracking</b>
                </td>
                <td className="yes">Yes</td>
                <td className="no">No</td>
                <td className="no">No</td>
              </tr>
              <tr>
                <td>
                  <b>One-click CSV / Sheets / PDF</b>
                </td>
                <td className="yes">Yes</td>
                <td className="no">No</td>
                <td>CSV only</td>
              </tr>
              <tr>
                <td>
                  <b>Cost</b>
                </td>
                <td>Free</td>
                <td>Free</td>
                <td>Paid editions</td>
              </tr>
            </tbody>
          </table>
          <p>
            Want the full breakdown of every method?{" "}
            <a href="/blog/how-to-track-attendance-in-google-meet">
              Read our step-by-step guide to tracking attendance in Google Meet
            </a>
            , or the{" "}
            <a href="/blog/google-meet-attendance-tracker">
              complete guide to choosing a Google Meet attendance tracker
            </a>
            . Teaching online?{" "}
            <a href="/google-meet-attendance-for-teachers">
              See Trackr for teachers
            </a>
            .
          </p>

          <CtaBand
            title={
              <>
                Install once, never take roll <em>again.</em>
              </>
            }
            sub="Add the free Trackr extension and your next Google Meet tracks itself — local-only, no sign-up, exportable in one click."
          />

          <h2>Frequently asked questions</h2>
          <div className="faq" style={{ maxWidth: "none" }}>
            {faq.map((it, i) => (
              <details key={i} open={i === 0}>
                <summary>
                  {it.q}
                  <span className="plus">+</span>
                </summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>

          <RelatedPosts
            items={[
              {
                href: "/blog/google-meet-attendance-tracker",
                title: "Google Meet attendance tracker: the complete guide",
                note: "Guide",
              },
              {
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "How-to",
              },
              {
                href: "/google-meet-attendance-for-teachers",
                title: "Google Meet attendance for teachers",
                note: "For teachers",
              },
            ]}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
