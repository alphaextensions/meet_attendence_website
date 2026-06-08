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

const meta = landingPages.find((p) => p.path === "/for-team-leads")!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: { title: meta.title, description: meta.description, url: meta.path },
};

const faq: FaqItem[] = [
  {
    q: "Does Google Meet track attendance for managers automatically?",
    a: "Only on certain paid Workspace tiers, and an admin has to enable the attendance report first. If you&apos;re running stakeholder calls on a mixed bag of accounts — or you want rejoins and a clean per-meeting export — Trackr handles it without waiting on IT.",
  },
  {
    q: "Can I see who rejoined a call after dropping out?",
    a: "Yes. Trackr keeps a per-meeting timeline, so a stakeholder who lost their connection and came back shows up as one attendee with two join events — not as a no-show. You see who was actually in the room, not just who happened to be visible at the 30-minute mark.",
  },
  {
    q: "Can I rename the cryptic Meet codes into something the report can use?",
    a: "Absolutely. Rename &quot;abc-defg-hij&quot; to &quot;Steering Cmte · Q2&quot; or &quot;Vendor Onboarding — Week 3,&quot; fix nicknames, and Trackr remembers it for next time. Your governance PDF reads like a record, not a string of random letters.",
  },
  {
    q: "Do I need a license for every person on the team?",
    a: "No. There&apos;s no per-seat SaaS pricing and no admin rollout. Whoever runs the meeting installs the free extension, and that&apos;s it — the attendance is captured on their machine for their calls.",
  },
];

export default function TeamLeadsLanding() {
  return (
    <>
      <JsonLd
        schemas={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "For team leads", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "For team leads" }]}
      />

      <header className="subhero">
        <div className="wrap">
          <span className="eyebrow">free · for team leads</span>
          <h1>{meta.heading}</h1>
          <p className="lede">
            <strong>Google Meet attendance for team leads</strong> shouldn&apos;t
            mean scrolling back through chat, comparing two screenshots, and
            guessing who was really on the line. Trackr logs every join, leave,
            and rejoin on your stakeholder calls — so the answer to &quot;who
            actually attended?&quot; is already written down when someone asks.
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
            <a className="btn btn-ghost" href="#how-leads">
              See how it works
            </a>
          </div>
        </div>
      </header>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap lp-grid">
          <div>
            <h2 style={{ marginTop: 0 }}>
              No more <em>attendance archaeology</em> after the call
            </h2>
            <p style={{ color: "var(--ink-2)", fontSize: 18 }}>
              You ran the meeting, took the notes, and chased the action items.
              The last thing you want is to reconstruct who showed up from
              memory and a half-frozen grid. Meeting attendance for managers
              should be a byproduct of the call, not homework after it.
            </p>
            <ul className="lp-points">
              <li>
                <span className="pt-ic">✓</span>
                <div>
                  <b>Who actually joined</b>
                  <span>
                    Every attendee captured the moment they enter — across
                    stakeholder calls, onboarding sessions, and standing reviews.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">↻</span>
                <div>
                  <b>Rejoins, not false absences</b>
                  <span>
                    A per-meeting timeline shows who dropped and came back, so a
                    flaky connection never reads as a no-show.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">✎</span>
                <div>
                  <b>Rename the cryptic codes</b>
                  <span>
                    Turn &quot;abc-defg-hij&quot; into &quot;Steering Cmte ·
                    Q2&quot; so every record is searchable later.
                  </span>
                </div>
              </li>
              <li>
                <span className="pt-ic">▤</span>
                <div>
                  <b>PDF for governance reviews</b>
                  <span>
                    A tidy per-meeting attendance report you can drop straight
                    into the next audit or steering pack — generated, not
                    retyped.
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div style={{ position: "relative" }}>
            <div className="clipboard" style={{ transform: "rotate(1.2deg)" }}>
              <div className="clip-head">
                <div className="title">Steering Cmte · Q2</div>
                <div className="date">Thu · 2pm</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Priya Nair <small>full call</small>
                </div>
                <div className="clip-time">2:00</div>
              </div>
              <div className="clip-row">
                <div className="tick late"></div>
                <div className="clip-name">
                  Marcus Hall <small>joined late</small>
                </div>
                <div className="clip-time late">2:11</div>
              </div>
              <div className="clip-row">
                <div className="tick checked"></div>
                <div className="clip-name">
                  Dana Okoro <small>rejoined ×1</small>
                </div>
                <div className="clip-time">2:00</div>
              </div>
              <div className="clip-row">
                <div className="tick absent"></div>
                <div
                  className="clip-name"
                  style={{ opacity: 0.7, textDecoration: "line-through" }}
                >
                  Tomás Vidal
                </div>
                <div className="clip-time absent">missed</div>
              </div>
              <div className="clip-foot">
                <span>9 of 11 here</span>
                <span className="pill">PDF ready</span>
              </div>
            </div>
            <div className="sticky">
              Send the deck to
              <br />
              Tomás — missed
              <br />
              the budget vote 🤔
            </div>
          </div>
        </div>
      </section>

      <section id="how-leads" style={{ paddingTop: 24 }}>
        <div className="wrap article-wrap prose">
          <h2>From frozen grid to filed record in three steps</h2>
          <ol>
            <li>
              Install Trackr from the Chrome Web Store and start your stakeholder
              call or onboarding session in Google Meet as usual.
            </li>
            <li>
              Run the meeting. Trackr watches the participant panel and logs each
              join, leave, and rejoin against a per-meeting timeline — quietly,
              in the background.
            </li>
            <li>
              When you wrap, rename the meeting code to something legible, fix any
              nicknames, and export a per-meeting PDF for the next governance
              review.
            </li>
          </ol>
          <div className="tip leaf">
            <span className="tip-ic">tip</span>
            <p>
              For recurring reviews, rename the meeting once — Trackr keeps the
              label for every future session, so your whole quarter of
              &quot;Steering Cmte&quot; calls lines up in one consistent,
              audit-ready history.
            </p>
          </div>
          <p>
            Moving people between platforms? See how the same record looks in our
            guide to the{" "}
            <a href="/blog/teams-meeting-attendance-report">
              Microsoft Teams meeting attendance report
            </a>
            , or compare every approach in our roundup of the{" "}
            <a href="/blog/best-ways-to-track-online-meeting-attendance-2026">
              best ways to track online meeting attendance in 2026
            </a>
            .
          </p>

          <h2>Questions team leads ask first</h2>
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
                Make &quot;who attended?&quot; a <em>solved</em> question.
              </>
            }
            sub="Install Trackr and your next stakeholder call files its own attendance — joins, rejoins, and a governance-ready PDF. Free, no per-seat fee."
          />

          <RelatedPosts
            items={[
              {
                href: "/google-meet-attendance-tracker-chrome-extension",
                title: "The Trackr Chrome extension, explained",
                note: "Install",
              },
              {
                href: "/blog/best-ways-to-track-online-meeting-attendance-2026",
                title: "Best ways to track online meeting attendance in 2026",
                note: "Guide",
              },
              {
                href: "/blog/teams-meeting-attendance-report",
                title: "Teams meeting attendance report: the complete guide",
                note: "Compare",
              },
            ]}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}
