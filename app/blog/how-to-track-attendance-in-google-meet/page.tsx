import type { Metadata } from "next";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import CtaBand from "../../components/CtaBand";
import RelatedPosts from "../../components/RelatedPosts";
import JsonLd from "../../components/JsonLd";
import QuickAnswer from "../../components/QuickAnswer";
import KeyTakeaways from "../../components/KeyTakeaways";
import { PostHero, StepFlow, AnnotatedPanel } from "../../components/Figures";
import { CHROME_URL, LAST_UPDATED } from "../../lib/site";
import { blogPosts } from "../../lib/content";
import {
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "../../lib/schema";
import type { FaqItem } from "../../lib/faq";

const meta = blogPosts.find(
  (p) => p.path === "/blog/how-to-track-attendance-in-google-meet"
)!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: {
    type: "article",
    title: meta.title,
    description: meta.description,
    url: meta.path,
  },
};

const faq: FaqItem[] = [
  {
    q: "Does Google Meet keep track of who attended?",
    a: "Sometimes. Google Meet can auto-generate an attendance report, but only on certain paid Workspace and Education editions, and only after an administrator turns the feature on. On free personal Gmail and lower-tier business plans there is no built-in record, which is why most people use a manual method or a browser extension.",
  },
  {
    q: "How do I see the Google Meet attendance report?",
    a: "If your edition supports it and an admin has enabled it, the meeting organizer receives an email shortly after the call with a Google Sheets spreadsheet attached. It lists each participant's name, email, first-join time, leave time, and total duration. There is no live in-call version of the final report.",
  },
  {
    q: "Can I track attendance in Google Meet for free?",
    a: "Yes. You can take attendance manually by screenshotting the People panel, or you can install a free extension like Trackr that checks names off automatically as people join and leave, then exports to CSV, Google Sheets, or PDF — on any account, including free personal Gmail.",
  },
  {
    q: "Does the old “five or more participants” rule still apply?",
    a: "No. Google retired the five-participant threshold in March 2022. Education Plus and the Teaching and Learning Upgrade now auto-generate reports for meetings with two or more participants, and business and enterprise editions have no documented participant minimum — the organizer simply toggles tracking per meeting.",
  },
];

export default function Post() {
  return (
    <>
      <JsonLd
        schemas={[
          articleSchema({
            headline: meta.heading,
            description: meta.description,
            path: meta.path,
            datePublished: meta.date,
            dateModified: LAST_UPDATED,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: "Track attendance in Google Meet", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: "Track attendance in Google Meet" },
        ]}
      />

      <article className="article">
        <div className="wrap">
          <div className="subhero" style={{ padding: "12px 0 0" }}>
            <span className="eyebrow">step-by-step guide</span>
            <h1>{meta.heading}</h1>
            <div className="meta-line">
              <span>Updated June 8, 2026</span>
              <span className="dot" />
              <span>{meta.readMins} min read</span>
              <span className="dot" />
              <span>By the Trackr team</span>
            </div>
          </div>
        </div>

        <div className="wrap article-wrap prose">
          <QuickAnswer>
            <p>
              To learn <strong>how to track attendance in Google Meet</strong>,
              you have three options: Google&apos;s built-in report (paid
              Workspace and Education editions only, after an admin enables it),
              a manual method using the People panel, or a free browser extension
              that checks names off automatically on any account.
            </p>
          </QuickAnswer>

          <PostHero
            tag="Google Meet"
            title={
              <>
                Who showed up <em>before</em> the report arrives
              </>
            }
            rows={[
              { name: "Maya Patel", state: "ok" },
              { name: "Sofia Reyes", state: "late" },
              { name: "Olivia Tan", state: "no" },
            ]}
            accent="marker"
            ariaLabel="A roster preview showing one on-time attendee, one late arrival, and one absentee."
          />

          <KeyTakeaways
            items={[
              <>
                Google Meet&apos;s built-in attendance report is{" "}
                <strong>paid-edition only</strong> (Business Plus, several
                Enterprise and Essentials tiers, Education Plus, and the Teaching
                and Learning Upgrade) and must be switched on by an admin.
              </>,
              <>
                The report arrives as an email to the organizer with a{" "}
                <strong>Google Sheets</strong> spreadsheet attached — after the
                meeting, never live.
              </>,
              <>
                The old &ldquo;5 or more participants&rdquo; rule was retired in
                2022; there is no longer a high participant minimum.
              </>,
              <>
                On free personal Gmail or lower business tiers, your real choices
                are the manual method or a free extension like Trackr.
              </>,
            ]}
          />

          <p className="lead">
            If you run a class, cohort, or standing team meeting on Google Meet,
            you have probably wondered how to keep a clean attendance record
            without babysitting a notebook. Below is each real method, what it
            actually captures, and which one fits your account.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#built-in">Does Google Meet keep track of who attended?</a>
              </li>
              <li>
                <a href="#report">How do I see the attendance report?</a>
              </li>
              <li>
                <a href="#manual">How do I track attendance for free?</a>
              </li>
              <li>
                <a href="#extension">Is there a one-click way to do this?</a>
              </li>
              <li>
                <a href="#compare">Which method should I use?</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="built-in">Does Google Meet keep track of who attended?</h2>
          <p>
            Only on certain paid plans, and only after an administrator turns it
            on. Google Meet <em>can</em> email the organizer an attendance report
            automatically, but it is not available on free personal Gmail or on
            the lower-tier business and education editions.
          </p>
          <p>The built-in report is included on these paid editions:</p>
          <ul>
            <li>Business Plus</li>
            <li>Enterprise Standard and Enterprise Plus</li>
            <li>
              Essentials, Enterprise Essentials, Enterprise Essentials Plus, and
              Enterprise Starter
            </li>
            <li>Education Plus and the Teaching and Learning Upgrade</li>
          </ul>
          <p>
            It is <strong>not</strong> included on Business Starter, Business
            Standard, Education Fundamentals, Education Standard, or free personal
            Gmail accounts.
          </p>
          <p>
            Even on an eligible edition, the feature is admin-gated. An
            administrator turns it on under{" "}
            <strong>
              Admin console &rarr; Apps &rarr; Google Workspace &rarr; Google
              Meet &rarr; Meet video settings &rarr; Attendance reporting
            </strong>
            , by enabling &ldquo;Provide moderators attendance reports after the
            meeting.&rdquo; Until that toggle is on, organizers get nothing.
          </p>
          <blockquote>
            One thing to clear up: the old &ldquo;5 or more participants&rdquo;
            requirement was retired in March 2022. Education Plus and the
            Teaching and Learning Upgrade now generate reports for meetings with
            2+ participants, and business and enterprise editions have no
            documented participant minimum — the organizer just toggles tracking
            per meeting.
          </blockquote>

          <h2 id="report">How do I see the Google Meet attendance report?</h2>
          <p>
            Check the organizer&apos;s inbox after the call. When the feature is
            available and enabled, Google emails the meeting organizer a Google
            Sheets spreadsheet a few minutes after the meeting ends. There is no
            real-time report — during the call you only get the live People
            panel.
          </p>

          <StepFlow
            steps={[
              {
                title: "Host the meeting",
                desc:
                  "Start your Google Meet on an eligible edition. The organizer toggles attendance tracking on for that call.",
              },
              {
                title: "Meeting ends",
                desc:
                  "Google compiles join and leave events once everyone has left the call.",
              },
              {
                title: "Email arrives",
                desc:
                  "A few minutes later the organizer receives an email with a Google Sheets file attached.",
              },
              {
                title: "Open the Sheet",
                desc:
                  "Review it in Google Sheets, then export to CSV yourself if you need a different format.",
              },
            ]}
            caption="How the built-in report reaches you — after the meeting, by email, never live."
            accent="sky"
            ariaLabel="A four-step flow: host the meeting, meeting ends, the email arrives, then open the Google Sheets report."
          />

          <p>
            The spreadsheet itself is plain but useful. Each row is one
            participant, with a handful of columns:
          </p>

          <AnnotatedPanel
            title="Attendance report"
            badge="Sheets"
            rows={[
              { name: "Participant name", meta: "Maya Patel" },
              { name: "Email", meta: "maya@…" },
              { name: "First-join time", meta: "9:00" },
              { name: "Leave time", meta: "9:52" },
              { name: "Total duration", meta: "52 min" },
            ]}
            legend={[
              {
                title: "Name",
                desc:
                  "Dial-in callers show phone digits; meeting-room hardware shows the room name.",
              },
              {
                title: "Email",
                desc:
                  "The signed-in address, when available — blank for some guests.",
              },
              {
                title: "First-join time",
                desc:
                  "When the person first entered the call. Raw timestamp only — no late flag.",
              },
              {
                title: "Leave time",
                desc:
                  "When they last left. Re-joins are reflected in the totals.",
              },
              {
                title: "Total duration",
                desc:
                  "Minutes in the call. Breakout rooms (since May 2024) appear in separate tabs.",
              },
            ]}
            caption="What a Google Meet attendance Sheet contains. It gives you timestamps, but no interpretation."
            accent="leaf"
            ariaLabel="A mock attendance spreadsheet listing name, email, first-join time, leave time, and total duration, with an explanation of each column."
          />

          <p>
            That is genuinely handy for a basic record. But notice what is{" "}
            <em>not</em> there: nothing flags who arrived late, nothing surfaces
            who slipped out early beyond the raw times, and each Sheet stands
            alone — there is no running history or cross-meeting total. And of
            course none of it exists on a free account.
          </p>

          <h2 id="manual">How do I track attendance in Google Meet for free?</h2>
          <p>
            Use the People panel. On any account — free Gmail included — you can{" "}
            <strong>track attendance in Google Meet</strong> by hand, no special
            edition required.
          </p>
          <ol>
            <li>
              Open the <strong>People</strong> panel (the participants icon) to
              see everyone currently in the call.
            </li>
            <li>
              Screenshot it, or tick names off a printed roster as people join.
            </li>
            <li>
              After the meeting, type who attended into a spreadsheet — see our{" "}
              <a href="/blog/meeting-attendance-sheet-template">
                free meeting attendance sheet template
              </a>{" "}
              for a head start.
            </li>
          </ol>
          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              The manual method misses late arrivals and early leavers unless you
              watch the panel the whole time — which defeats the point of being
              present with your group. It is free, but it is the most effort.
            </p>
          </div>

          <h2 id="extension">Is there a one-click way to do this?</h2>
          <p>
            Yes — a browser extension. It removes the manual step entirely and
            works on any account, free or paid. Install it once and every Google
            Meet you open is tracked automatically. This is what{" "}
            <a href="/">Trackr</a> does:
          </p>
          <ol>
            <li>Add Trackr to Chrome from the Chrome Web Store (free).</li>
            <li>
              Start or join your Google Meet as normal — Trackr checks each
              person off as they join and notes when they leave.
            </li>
            <li>
              Rename the meeting (&ldquo;abc-defg-hij&rdquo; &rarr; &ldquo;Tuesday
              Cohort&rdquo;), fix any nicknames, and export to CSV, Google Sheets,
              or PDF.
            </li>
          </ol>
          <p>
            Because it keeps a history across meetings, you also get late-arrival
            flags, early-leaver detection, and weekly summaries — none of which
            the built-in report offers, and all of which work on a free Gmail
            account.
          </p>

          <h2 id="compare">Which method should I use?</h2>
          <p>
            If your school or company already pays for an eligible Workspace
            edition and you only need a basic record, the built-in report is
            fine. For everyone else — and anyone who wants late flags and history
            — a free extension is the least-effort, most-complete option. Here is
            how the three compare side by side.
          </p>
          <table className="compare">
            <thead>
              <tr>
                <th>&nbsp;</th>
                <th>Built-in report</th>
                <th>Manual</th>
                <th>Trackr extension</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b>Works on free accounts</b>
                </td>
                <td className="no">No</td>
                <td className="yes">Yes</td>
                <td className="yes">Yes</td>
              </tr>
              <tr>
                <td>
                  <b>Automatic (no manual step)</b>
                </td>
                <td className="yes">Yes</td>
                <td className="no">No</td>
                <td className="yes">Yes</td>
              </tr>
              <tr>
                <td>
                  <b>Late / early-leave flags</b>
                </td>
                <td className="no">No</td>
                <td className="no">No</td>
                <td className="yes">Yes</td>
              </tr>
              <tr>
                <td>
                  <b>Cross-meeting history</b>
                </td>
                <td className="no">No</td>
                <td className="no">No</td>
                <td className="yes">Yes</td>
              </tr>
              <tr>
                <td>
                  <b>Cost</b>
                </td>
                <td>Paid editions</td>
                <td>Free</td>
                <td>Free</td>
              </tr>
            </tbody>
          </table>

          <CtaBand
            title={
              <>
                Track your next Meet <em>automatically.</em>
              </>
            }
            sub="Install Trackr and stop choosing between paying attention and taking attendance. Free, local-only, no sign-up."
          />

          <h2 id="faq">Frequently asked questions</h2>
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

          <div className="article-foot">
            <span className="by">Written by the Trackr team</span>
            <a
              className="btn btn-ghost"
              href={CHROME_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to Chrome — free
            </a>
          </div>

          <RelatedPosts
            items={[
              {
                href: "/blog/google-meet-attendance-tracker",
                title: "Google Meet attendance tracker: the complete guide",
                note: "Guide",
              },
              {
                href: "/blog/who-attended-zoom-meeting",
                title: "How to see who attended a Zoom meeting",
                note: "Zoom",
              },
              {
                href: "/google-meet-attendance-for-teachers",
                title: "Google Meet attendance for teachers",
                note: "For teachers",
              },
            ]}
          />
        </div>
      </article>

      <Footer />
    </>
  );
}
