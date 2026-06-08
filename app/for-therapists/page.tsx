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

const meta = landingPages.find((p) => p.path === "/for-therapists")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: { title: meta.title, description: meta.description, url: meta.path },
};

const faq: FaqItem[] = [
  {
    q: "Is this HIPAA-compliant for teletherapy?",
    a: "Trackr doesn’t transmit, store, or process anything on our end — there is no “our end.” Every attendance log stays on your own computer, which gives it a HIPAA-friendly posture for privacy-conscious workflows. That said, compliance depends on your full setup, not one tool, and Trackr is not a Business Associate — we sign no BAA and never touch your data.",
  },
  {
    q: "Does Trackr record the session audio or video?",
    a: "No. Trackr never captures audio, video, screen, or chat. It only reads the participant list that everyone in the call can already see and notes the date and times people were present — nothing about what was said.",
  },
  {
    q: "Can I keep a monthly attendance log for billing and insurance?",
    a: "Yes. Trackr keeps a running history across all your sessions, so you can pull a clean monthly attendance log — dates and presence per client or group — and export it as PDF or CSV for your billing or intake notes in one click.",
  },
  {
    q: "Can I fix an attendance record after the session?",
    a: "Yes. Rename a meeting to your group’s name, correct a nickname, or mark someone present if they joined by phone after the fact. Your edits sit alongside the original log — nothing is overwritten or deleted.",
  },
];

export default function TherapistsLanding() {
  return (
    <>
      <JsonLd
        schemas={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "For therapists", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "For therapists" }]}
      />

      <header className="subhero">
        <div className="wrap">
          <span className="eyebrow">free · for therapists</span>
          <h1>{meta.heading}</h1>
          <p className="lede">
            <strong>Google Meet attendance for therapists</strong> shouldn&apos;t
            mean a third-party server holding details about who is in your care.
            Trackr keeps a quiet, local-only record of teletherapy attendance —
            just the dates people showed up, never a word of what was said — so
            your billing and intake paperwork has the dates it needs and nothing
            it doesn&apos;t.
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
            <a className="btn btn-ghost" href="#how-therapists">
              See how it works
            </a>
          </div>
        </div>
      </header>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap lp-grid">
          <div>
            <h2 style={{ marginTop: 0 }}>
              Records you can bill from, <em>without</em> the privacy headache
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
              You need dependable proof of who attended each session for
              superbills, insurance, and intake — but the last thing a
              teletherapy practice needs is another cloud service collecting
              data about clients. Trackr keeps the record, and only the record,
              right where it belongs: on your machine.
            </p>
            <ul className="lp-points">
              <li>
                <span className="pt-ic">⌂</span>
                <div>
                  <b>Local-only by design</b>
                  <span>
                    Every log lives in your browser on your computer. Nothing is
                    uploaded — a genuinely HIPAA-friendly posture.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">✕</span>
                <div>
                  <b>Never records audio or video</b>
                  <span>
                    Trackr notes presence and times only. No recording, no
                    transcript, no chat — nothing about the session itself.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">▤</span>
                <div>
                  <b>Monthly attendance log</b>
                  <span>
                    A tidy per-client or per-group summary of dates attended,
                    ready for billing and insurance — PDF or CSV.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">✎</span>
                <div>
                  <b>Edit after the fact</b>
                  <span>
                    Fix a name, rename the room to your group, or mark a
                    phone-in client present — without touching the raw log.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div style={{ position: "relative" }}>
            <div className="clipboard" style={{ transform: "rotate(1.2deg)" }}>
              <div className="clip-head">
                <div className="title">Group Session · Tue</div>
                <div className="date">May · 6pm</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Client A <small>full session</small>
                </div>
                <div className="clip-time">6:00</div>
              </div>
              <div className="clip-row">
                <div className="tick late"></div>
                <div className="clip-name">
                  Client B <small>joined late</small>
                </div>
                <div className="clip-time late">6:08</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Client C <small>by phone</small>
                </div>
                <div className="clip-time">6:00</div>
              </div>
              <div className="clip-row">
                <div className="tick absent"></div>
                <div
                  className="clip-name"
                  style={{ opacity: 0.7, textDecoration: "line-through" }}
                >
                  Client D
                </div>
                <div className="clip-time absent">absent</div>
              </div>
              <div className="clip-foot">
                <span>3 of 4 present</span>
                <span className="pill">stays on device</span>
              </div>
            </div>
            <div className="sticky">
              Export May
              <br />
              for superbills —
              <br />
              dates only 🗒️
            </div>
          </div>
        </div>
      </section>

      <section id="how-therapists" style={{ paddingTop: 24 }}>
        <div className="wrap article-wrap prose">
          <h2>From session to billing record in three steps</h2>
          <ol>
            <li>
              Install Trackr from the Chrome Web Store and open your teletherapy
              session in Google Meet as you normally would.
            </li>
            <li>
              Run the session. Trackr quietly reads the participant panel,
              noting who joined and when — no audio, no video, nothing leaves
              your computer.
            </li>
            <li>
              Afterward, rename the room to your client or group, fix any
              nicknames, and export the month&apos;s attendance log as PDF or
              CSV for billing and insurance.
            </li>
          </ol>
          <div className="tip leaf">
            <span className="tip-ic">tip</span>
            <p>
              Because everything stays local, take a moment to export a backup
              at the end of each month and store it inside your own secure
              records system — the same place you keep your other client
              paperwork.
            </p>
          </div>
          <p>
            Running recovery or peer-support groups too? Here&apos;s how to
            produce trustworthy{" "}
            <a href="/blog/proof-of-attendance-online-recovery-group-sessions">
              proof of attendance for online recovery &amp; group sessions
            </a>{" "}
            without exposing anyone&apos;s details. For the full picture of every
            option, see our guide to{" "}
            <a href="/blog/how-to-track-attendance-in-google-meet">
              how to track attendance in Google Meet
            </a>
            .
          </p>

          <h2>Questions therapists ask first</h2>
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

          <CtaBand
            title={
              <>
                Keep the <em>dates</em>. Keep them private.
              </>
            }
            sub="Install Trackr and your teletherapy attendance logs itself — locally, no audio, no video, no cloud. Free, forever."
          />

          <RelatedPosts
            items={[
              {
                href: "/blog/proof-of-attendance-online-recovery-group-sessions",
                title: "Proof of attendance for online recovery & group sessions",
                note: "Guide",
              },
              {
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "Guide",
              },
              {
                href: "/google-meet-attendance-tracker-chrome-extension",
                title: "The Trackr Chrome extension, explained",
                note: "Install",
              },
            ]}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
