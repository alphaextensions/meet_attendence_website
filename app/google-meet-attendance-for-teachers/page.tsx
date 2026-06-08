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
  (p) => p.path === "/google-meet-attendance-for-teachers"
)!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: { title: meta.title, description: meta.description, url: meta.path },
};

const faq: FaqItem[] = [
  {
    q: "Does Google Meet take attendance automatically for teachers?",
    a: "Google Meet only generates an attendance report for some paid Education and Workspace tiers, and an admin has to switch it on. If you're on a free or basic account — or you want late flags and weekly summaries — a free extension like Trackr fills the gap.",
  },
  {
    q: "Will my students know I'm tracking attendance?",
    a: "Trackr only reads the participant list that's already visible to everyone in the call, and it never notifies anyone. As a good-practice matter we still recommend telling your class you keep attendance, exactly as you would in a physical classroom.",
  },
  {
    q: "Can I get a weekly attendance summary for the front office?",
    a: "Yes. Trackr keeps a history across all your classes, so you can export a clean weekly or monthly summary as PDF or CSV in one click — no retyping into a spreadsheet.",
  },
  {
    q: "Is it really free for teachers?",
    a: "Completely free, with no trial and no per-seat fee. It was built by one developer who got tired of taking attendance by hand, and it stays free for classes of any size.",
  },
];

export default function TeachersLanding() {
  return (
    <>
      <JsonLd
        schemas={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "For teachers", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "For teachers" }]}
      />

      <header className="subhero">
        <div className="wrap">
          <span className="eyebrow">free · for teachers</span>
          <h1>{meta.heading}</h1>
          <p className="lede">
            <strong>Google Meet attendance for teachers</strong> shouldn&apos;t
            mean a notebook beside your laptop and a frantic tick-off while
            you&apos;re mid-sentence. Trackr quietly checks your roster as
            students join, flags the late ones, and hands you a report when
            class ends.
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
            <a className="btn btn-ghost" href="#how-teachers">
              See how it works
            </a>
          </div>
        </div>
      </header>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap lp-grid">
          <div>
            <h2 style={{ marginTop: 0 }}>
              Built for the way a class <em>actually</em> runs
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
              You&apos;re teaching, watching the chat, screen-sharing, and
              answering three raised hands at once. Roll call is the thing that
              slips. Trackr makes it the thing you never think about.
            </p>
            <ul className="lp-points">
              <li>
                <span className="pt-ic">✓</span>
                <div>
                  <b>Auto-checked roster</b>
                  <span>
                    Names tick themselves off as students join — no notebook, no
                    split attention.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">!</span>
                <div>
                  <b>Late-arrival flags</b>
                  <span>
                    See exactly who rolled in at 9:04 — perfect for the
                    chronically-late parent email.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">↓</span>
                <div>
                  <b>Catches the early-leavers</b>
                  <span>
                    Trackr notes who slipped out at 8:55, not just who showed up
                    at the start.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">▤</span>
                <div>
                  <b>One-click reports for the office</b>
                  <span>
                    A tidy weekly or monthly summary PDF for the principal —
                    generated, not retyped.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div style={{ position: "relative" }}>
            <div className="clipboard" style={{ transform: "rotate(1.2deg)" }}>
              <div className="clip-head">
                <div className="title">Period 3 · Algebra</div>
                <div className="date">Mon · 9am</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Maya Patel <small>on time</small>
                </div>
                <div className="clip-time">9:00</div>
              </div>
              <div className="clip-row">
                <div className="tick late"></div>
                <div className="clip-name">
                  Sofia Reyes <small>late again</small>
                </div>
                <div className="clip-time late">9:04</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Jaden Brooks <small>full lesson</small>
                </div>
                <div className="clip-time">9:00</div>
              </div>
              <div className="clip-row">
                <div className="tick absent"></div>
                <div
                  className="clip-name"
                  style={{ opacity: 0.7, textDecoration: "line-through" }}
                >
                  Olivia Tan
                </div>
                <div className="clip-time absent">absent</div>
              </div>
              <div className="clip-foot">
                <span>26 of 28 here</span>
                <span className="pill">93% today</span>
              </div>
            </div>
            <div className="sticky">
              Email Sofia&apos;s
              <br />
              parents? 3rd time
              <br />
              this week 🤔
            </div>
          </div>
        </div>
      </section>

      <section id="how-teachers" style={{ paddingTop: 24 }}>
        <div className="wrap article-wrap prose">
          <h2>From notebook to no-effort in three steps</h2>
          <ol>
            <li>
              Install Trackr from the Chrome Web Store and open your class in
              Google Meet as usual.
            </li>
            <li>
              Teach. Trackr watches the participant panel and checks each
              student off the moment they join — and notes when they leave.
            </li>
            <li>
              After class, rename the meeting to your class period, fix any
              nicknames, and export the day&apos;s attendance as CSV or PDF.
            </li>
          </ol>
          <div className="tip leaf">
            <span className="tip-ic">tip</span>
            <p>
              Set a late threshold per class — five minutes for first period,
              two for a tight elective — and Trackr flags arrivals against the
              right rule automatically.
            </p>
          </div>
          <p>
            Want the full rundown of every option, including Google&apos;s
            built-in report?{" "}
            <a href="/blog/how-to-track-attendance-in-google-meet">
              Read our step-by-step guide to tracking attendance in Google Meet
            </a>
            .
          </p>

          <h2>Questions teachers ask first</h2>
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
                Get your <em>Mondays</em> back.
              </>
            }
            sub="Install Trackr and let next week's roll call take care of itself. Free, forever, for classes of any size."
          />

          <RelatedPosts
            items={[
              {
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "Guide",
              },
              {
                href: "/blog/meeting-attendance-sheet-template",
                title: "Free meeting attendance sheet template",
                note: "Template",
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
