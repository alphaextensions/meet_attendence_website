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

const meta = landingPages.find((p) => p.path === "/for-course-creators")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: { title: meta.title, description: meta.description, url: meta.path },
};

const faq: FaqItem[] = [
  {
    q: "Does live attendance actually predict who finishes a cohort?",
    a: "It's the earliest signal you get. A student who quietly stops showing up to live calls in week 3 is far more likely to ghost by week 6 than someone who's still in the room. Watching live attendance lets you reach out while a check-in still matters — long before the final-project deadline tells you it's too late.",
  },
  {
    q: "Can I export cohort attendance to my gradebook or LMS?",
    a: "Yes. Trackr keeps a history across every session, so you can export a clean CSV or PDF per student and drop it straight into Teachable, Kajabi, a Google Sheet, or whatever gradebook your program runs. No retyping names from a participant panel.",
  },
  {
    q: "What about bots, recorders, and note-takers skewing my numbers?",
    a: "Trackr filters out the obvious non-humans — meeting recorders, AI note-takers, and rejoining duplicates — so your completion stats reflect actual students, not a Fireflies bot that sat in the call for an hour.",
  },
  {
    q: "Is it free even for a large cohort?",
    a: "Completely free, no per-seat fee and no trial. Whether your cohort is 12 students or 200, the experience and the exports are the same. It was built by one developer who got tired of doing attendance by hand.",
  },
];

export default function CourseCreatorsLanding() {
  return (
    <>
      <JsonLd
        schemas={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "For course creators", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "For course creators" }]}
      />

      <header className="subhero">
        <div className="wrap">
          <span className="eyebrow">free · for course creators</span>
          <h1>{meta.heading}</h1>
          <p className="lede">
            <strong>Google Meet attendance for course creators</strong> is
            really about completion. The students who quietly drift out of your
            live calls are the same ones who never finish — Trackr tracks cohort
            attendance automatically, flags who&apos;s slipping, and lets you
            reach out while a nudge still lands.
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
            <a className="btn btn-ghost" href="#how-cohorts">
              See how it works
            </a>
          </div>
        </div>
      </header>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap lp-grid">
          <div>
            <h2 style={{ marginTop: 0 }}>
              Attendance is your earliest <em>completion</em> signal
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
              By the time someone misses the final project, they&apos;ve been
              gone for weeks. Live session attendance is the leading indicator —
              it tells you who&apos;s drifting in week 4, not week 8. Trackr
              turns that signal into something you can actually act on.
            </p>
            <ul className="lp-points">
              <li>
                <span className="pt-ic">✓</span>
                <div>
                  <b>Auto-logged across every session</b>
                  <span>
                    Each cohort call checks itself off — no spreadsheet open in a
                    second tab while you&apos;re teaching live.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">!</span>
                <div>
                  <b>At-risk students surface early</b>
                  <span>
                    See who&apos;s missed two calls in a row before they ghost
                    for good — and send the check-in that keeps them in.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">↓</span>
                <div>
                  <b>Bot-filtered, clean stats</b>
                  <span>
                    Recorders and AI note-takers get filtered out, so your
                    completion numbers reflect real students.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">▤</span>
                <div>
                  <b>Export straight to your gradebook</b>
                  <span>
                    One click to CSV or PDF per student — drop it into your LMS
                    or Sheet without retyping a single name.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div style={{ position: "relative" }}>
            <div className="clipboard" style={{ transform: "rotate(1.2deg)" }}>
              <div className="clip-head">
                <div className="title">Week 4 · Cohort</div>
                <div className="date">Thu · 6pm</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Priya Nair <small>4 of 4 calls</small>
                </div>
                <div className="clip-time">6:00</div>
              </div>
              <div className="clip-row">
                <div className="tick late"></div>
                <div className="clip-name">
                  Marcus Hill <small>fading fast</small>
                </div>
                <div className="clip-time late">6:18</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Dana Okoro <small>stayed full</small>
                </div>
                <div className="clip-time">6:00</div>
              </div>
              <div className="clip-row">
                <div className="tick absent"></div>
                <div
                  className="clip-name"
                  style={{ opacity: 0.7, textDecoration: "line-through" }}
                >
                  Leo Vance <small>missed 2 in a row</small>
                </div>
                <div className="clip-time absent">absent</div>
              </div>
              <div className="clip-foot">
                <span>17 of 20 here</span>
                <span className="pill">85% this week</span>
              </div>
            </div>
            <div className="sticky">
              DM Leo before
              <br />
              week 5 — at risk
              <br />
              of dropping 🤔
            </div>
          </div>
        </div>
      </section>

      <section id="how-cohorts" style={{ paddingTop: 24 }}>
        <div className="wrap article-wrap prose">
          <h2>From guesswork to a completion dashboard in three steps</h2>
          <ol>
            <li>
              Install Trackr from the Chrome Web Store and open your cohort
              session in Google Meet the way you always do.
            </li>
            <li>
              Teach. Trackr watches the participant panel, checks each student
              off as they join, notes who leaves early, and ignores the
              recorders and note-taker bots.
            </li>
            <li>
              After the call, rename the meeting to your cohort and week, fix any
              nicknames, and export attendance to CSV or PDF for your gradebook —
              or scan the history to spot who&apos;s at risk.
            </li>
          </ol>
          <div className="tip leaf">
            <span className="tip-ic">tip</span>
            <p>
              Don&apos;t wait for a perfect dashboard. The single highest-impact
              move is a short, human DM to anyone who&apos;s missed two calls in
              a row — sent the same week, not at the post-mortem.
            </p>
          </div>
          <p>
            New to all this? Start with our{" "}
            <a href="/blog/how-to-track-attendance-in-google-meet">
              step-by-step guide to tracking attendance in Google Meet
            </a>
            , then compare every method side by side in{" "}
            <a href="/blog/best-ways-to-track-online-meeting-attendance-2026">
              the best ways to track online meeting attendance in 2026
            </a>
            .
          </p>

          <h2>Questions course creators ask first</h2>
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
                Catch them <em>before</em> they ghost.
              </>
            }
            sub="Install Trackr and let every cohort session track itself — so you spot at-risk students in week 4, not at the final project. Free, forever, for cohorts of any size."
          />

          <RelatedPosts
            items={[
              {
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "Guide",
              },
              {
                href: "/blog/best-ways-to-track-online-meeting-attendance-2026",
                title: "Best ways to track online meeting attendance in 2026",
                note: "Comparison",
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
