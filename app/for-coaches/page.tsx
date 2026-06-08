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

const meta = landingPages.find((p) => p.path === "/for-coaches")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: { title: meta.title, description: meta.description, url: meta.path },
};

const faq: FaqItem[] = [
  {
    q: "How does this help with accountability in a group coaching program?",
    a: "Accountability starts with showing up, and Trackr makes attendance impossible to fudge. It logs who joined each call, who came late, and who left early — so when you tell a member they've missed the last three sessions, you have the dates in front of you instead of a vague hunch.",
  },
  {
    q: "Can I spot members who are quietly dropping off?",
    a: "Yes — that's the whole point. Trackr keeps a running history across every call, so the “haven't been in three weeks” pattern jumps out before someone silently churns. You catch the drop-off while a friendly nudge can still bring them back.",
  },
  {
    q: "Can I export a list of emails to follow up with?",
    a: "You can export attendance — names and any captured emails — as CSV in one click. Drop the no-shows into your email tool or CRM and send the “missed you on today's call” follow-up in a couple of minutes, not an afternoon.",
  },
  {
    q: "Is it really free, even for a big program?",
    a: "Completely free, with no trial and no per-seat fee. Whether your accountability group is twelve people or a hundred-plus members across several calls a week, the price stays the same: nothing.",
  },
];

export default function CoachesLanding() {
  return (
    <>
      <JsonLd
        schemas={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "For coaches", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "For coaches" }]}
      />

      <header className="subhero">
        <div className="wrap">
          <span className="eyebrow">free · for coaches</span>
          <h1>{meta.heading}</h1>
          <p className="lede">
            <strong>Google Meet attendance for coaches</strong> isn&apos;t about
            policing your people — it&apos;s about knowing who&apos;s doing the
            work. Trackr quietly logs who joins each accountability call, so the
            member who&apos;s slipped away for three weeks doesn&apos;t vanish on
            you. Spot the drop-off, send the nudge, keep the group moving.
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
            <a className="btn btn-ghost" href="#how-coaches">
              See how it works
            </a>
          </div>
        </div>
      </header>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap lp-grid">
          <div>
            <h2 style={{ marginTop: 0 }}>
              The whole program runs on <em>showing up</em>
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
              Transformation happens between the calls, but it only happens for
              people who keep coming back. Trackr turns group coaching attendance
              into a quiet record you can act on — not a memory you&apos;re
              trying to reconstruct on a Friday night.
            </p>
            <ul className="lp-points">
              <li>
                <span className="pt-ic">✓</span>
                <div>
                  <b>Auto-logged attendance</b>
                  <span>
                    Names check themselves off as members join your call — no
                    pausing the coaching to take a register.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">↓</span>
                <div>
                  <b>Catches the slow fade</b>
                  <span>
                    The &ldquo;haven&apos;t been in three weeks&rdquo; pattern
                    surfaces before a quiet member churns for good.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">@</span>
                <div>
                  <b>Email export for follow-ups</b>
                  <span>
                    Pull no-shows into a CSV and send the accountability nudge in
                    minutes, not an afternoon.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">∞</span>
                <div>
                  <b>Free even at 100+ members</b>
                  <span>
                    One accountability pod or a packed program — same tool, same
                    price of nothing.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div style={{ position: "relative" }}>
            <div className="clipboard" style={{ transform: "rotate(1.2deg)" }}>
              <div className="clip-head">
                <div className="title">Accountability Call · Thu</div>
                <div className="date">Thu · 7pm</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Dana Whitfield <small>3 weeks straight</small>
                </div>
                <div className="clip-time">7:00</div>
              </div>
              <div className="clip-row">
                <div className="tick late"></div>
                <div className="clip-name">
                  Marcus Lee <small>slipped in late</small>
                </div>
                <div className="clip-time late">7:11</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Priya Nair <small>full call</small>
                </div>
                <div className="clip-time">7:00</div>
              </div>
              <div className="clip-row">
                <div className="tick absent"></div>
                <div
                  className="clip-name"
                  style={{ opacity: 0.7, textDecoration: "line-through" }}
                >
                  Tom Alvarez
                </div>
                <div className="clip-time absent">3rd miss</div>
              </div>
              <div className="clip-foot">
                <span>14 of 17 here</span>
                <span className="pill">82% tonight</span>
              </div>
            </div>
            <div className="sticky">
              Check on Tom?
              <br />
              Gone 3 calls
              <br />
              now 👀
            </div>
          </div>
        </div>
      </section>

      <section id="how-coaches" style={{ paddingTop: 24 }}>
        <div className="wrap article-wrap prose">
          <h2>From guesswork to a real picture in three steps</h2>
          <ol>
            <li>
              Install Trackr from the Chrome Web Store and open your coaching
              call in Google Meet the way you always do.
            </li>
            <li>
              Run the session. Trackr watches the participant panel and logs who
              joined, who arrived late, and who left early — without you lifting
              a finger.
            </li>
            <li>
              After the call, rename the meeting to your program or pod, tidy any
              nicknames, and export the attendance as CSV so you can fire off
              follow-ups to whoever missed it.
            </li>
          </ol>
          <div className="tip leaf">
            <span className="tip-ic">tip</span>
            <p>
              Scan the history before each call, not after. A 30-second look at
              who&apos;s missed the last two sessions tells you exactly who to
              open with a &ldquo;great to see you back&rdquo; — or who to message
              before they drift away entirely.
            </p>
          </div>
          <p>
            If you also sell self-paced or cohort-based programs, the same
            attendance habits keep students on track —{" "}
            <a href="/for-course-creators">
              see how Trackr works for course creators and cohorts
            </a>
            . And if you&apos;re still deciding how to handle attendance at all,{" "}
            <a href="/blog/best-ways-to-track-online-meeting-attendance-2026">
              compare the best ways to track online meeting attendance in 2026
            </a>
            .
          </p>

          <h2>Questions coaches ask first</h2>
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
                Nobody falls through the <em>cracks</em>.
              </>
            }
            sub="Install Trackr and let every coaching call log itself. Free, forever, whether your program is twelve people or a hundred-plus."
          />

          <RelatedPosts
            items={[
              {
                href: "/blog/best-ways-to-track-online-meeting-attendance-2026",
                title: "The best ways to track online meeting attendance",
                note: "Guide",
              },
              {
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "How-to",
              },
              {
                href: "/for-course-creators",
                title: "Trackr for course creators & cohorts",
                note: "For you",
              },
            ]}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
