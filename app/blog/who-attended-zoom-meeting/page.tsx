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
  (p) => p.path === "/blog/who-attended-zoom-meeting"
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
    q: "How do I see who attended a Zoom meeting after it ends?",
    a: "Sign in to the Zoom web portal as the host, owner, or admin, open the Usage report (Analytics & Reports → Meetings & Webinars → Usage Reports, or Account Management → Reports for admins), search the date, and click the meeting's participant count to expand and export the attendee list as CSV.",
  },
  {
    q: "Can you see Zoom attendance on the free plan?",
    a: "No. Usage and Registration reports require a paid Zoom account (Pro, Business, Enterprise, Education, or API). Free Basic accounts cannot open the Usage report at all. On a free plan your only live view is the in-meeting Participants panel, which is not saved or exported after the call ends.",
  },
  {
    q: "How long does Zoom keep attendance reports?",
    a: "Zoom keeps meeting and usage data for the last 15 months, and you can search up to one month at a time. Registration reports are deleted when the meeting ID is removed (about 30 days after the scheduled date). Poll reports persist for up to 12 months. Export early to keep a permanent record.",
  },
  {
    q: "Who can access the Zoom Usage report?",
    a: "You must be the meeting host, the account owner or an admin, or hold a custom role that has the “Usage Reports” permission. Owners and admins can pull reports for the whole account; a licensed host sees their own meetings. Free Basic users cannot access it regardless of role.",
  },
  {
    q: "Why does someone appear twice in my Zoom report?",
    a: "If a participant leaves and rejoins the same meeting, Zoom logs each session as a separate row, so one person can show up multiple times with different join and leave times. Add up the durations, or dedupe by name and email, to get the true attendance per person.",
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
            { name: "Who attended a Zoom meeting", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: "Who attended a Zoom meeting" },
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
              To see <strong>who attended a Zoom meeting</strong>, sign in to the
              Zoom web portal as the host, owner, or admin, open the Usage report,
              search the meeting&rsquo;s date, and click the participant count to
              expand and export the CSV of names, join and leave times, and
              durations. This needs a paid plan.
            </p>
          </QuickAnswer>

          <KeyTakeaways
            items={[
              "The Usage report is Zoom's kept attendance record: names, emails (signed-in users only), join time, leave time, duration, and guest status.",
              "It requires a paid plan (Pro, Business, Enterprise, Education, or API) and the host, owner/admin, or a role with the Usage Reports permission. Free Basic accounts cannot open it.",
              "Data is kept for the last 15 months and searchable one month at a time, so export the CSV early.",
              "The in-meeting Participants panel is live only — it is never saved or exported after the meeting.",
              "On Google Meet instead? Trackr tracks attendance automatically on any plan.",
            ]}
          />

          <PostHero
            tag="Zoom"
            title={<>Usage report &mdash; who actually attended</>}
            rows={[
              { name: "Priya Sharma — joined 9:00", state: "ok" },
              { name: "Marcus Lee — joined 9:14", state: "late" },
              { name: "Guest (not signed in) — no email", state: "ok" },
              { name: "Dana Kim — registered, no-show", state: "no" },
            ]}
            accent="leaf"
            ariaLabel="Illustration of a Zoom Usage report listing attendees with join times, a late arrival, a guest with no email, and a registered no-show."
          />

          <p className="lead">
            Trying to figure out <strong>who attended a Zoom meeting</strong>{" "}
            after it ended? Zoom keeps a real attendance record for you in the
            Usage report &mdash; but only if you&rsquo;re on a paid plan, in the
            right role, and you grab it before the data ages out. Here&rsquo;s
            exactly where the report lives, who can open it, how long it stays,
            and the gotchas that trip people up.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#usage">Where is the Zoom attendance / usage report?</a>
              </li>
              <li>
                <a href="#data">What does the Usage report show?</a>
              </li>
              <li>
                <a href="#free">Can I see who attended on the free plan?</a>
              </li>
              <li>
                <a href="#retention">How long are Zoom reports kept?</a>
              </li>
              <li>
                <a href="#gotchas">What catches people out?</a>
              </li>
              <li>
                <a href="#meet">What about Google Meet?</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="usage">Where is the Zoom attendance / usage report?</h2>
          <p>
            The attendance record lives in Zoom&rsquo;s{" "}
            <strong>Usage report</strong>, in the web portal at zoom.us &mdash;
            not in the desktop or mobile app. The exact menu depends on your role,
            and the labels changed with the 2024 rebrand to{" "}
            <strong>Zoom Workplace</strong>:
          </p>
          <ul>
            <li>
              <strong>Owners and admins:</strong> Account Management &rarr;
              Reports &rarr; Usage Reports &rarr;{" "}
              <em>Meeting and webinar history</em>.
            </li>
            <li>
              <strong>Regular licensed users</strong> in the current Zoom
              Workplace UI: Analytics &amp; Reports &rarr; Meetings &amp;
              Webinars &rarr; Usage Reports &rarr;{" "}
              <em>Meeting and webinar history</em>.
            </li>
          </ul>
          <p>
            If a guide still says &ldquo;Account Management &rarr; Reports&rdquo;
            for everyone, it predates the rename &mdash; the menu is now{" "}
            <strong>Analytics &amp; Reports</strong> for non-admin users.
          </p>

          <StepFlow
            steps={[
              {
                title: "Open Reports",
                desc: "Sign in at zoom.us and go to Analytics & Reports → Usage Reports (admins: Account Management → Reports).",
              },
              {
                title: "Search the date",
                desc: "Set a date range that covers your meeting (one month at a time) and search the meeting history.",
              },
              {
                title: "Click the count",
                desc: "Find your meeting and click the number in the Participants column to expand the attendee list.",
              },
              {
                title: "Export the CSV",
                desc: "Export to download names, emails, join/leave times, and durations as a CSV you can keep.",
              },
            ]}
            caption="Getting the Zoom Usage report: Reports → search the date → click the participant count → export."
            accent="leaf"
            ariaLabel="Four-step flow for getting a Zoom Usage report: open Reports, search the date, click the participant count, and export the CSV."
          />

          <h2 id="data">What does the Usage report show?</h2>
          <p>
            The Usage report is the closest thing Zoom has to an attendance sheet.
            For each meeting, clicking the participant count expands a list with:
          </p>
          <ul>
            <li>
              <strong>Participant name</strong> as shown in the meeting.
            </li>
            <li>
              <strong>Email</strong> &mdash; but only if that participant was{" "}
              <em>signed in</em> to a Zoom account. Non-signed-in attendees show
              as &ldquo;Guest&rdquo; with no email.
            </li>
            <li>
              <strong>Join time</strong> and <strong>leave time</strong>.
            </li>
            <li>
              <strong>Duration</strong> in minutes.
            </li>
            <li>
              <strong>Guest status</strong> (in your account or not) and{" "}
              <strong>waiting-room status</strong> &mdash; note that people who
              never made it out of the waiting room are excluded from the list.
            </li>
          </ul>

          <AnnotatedPanel
            title="Meeting and webinar history"
            badge="CSV"
            rows={[
              { name: "Priya Sharma", meta: "priya@acme.com · 60 min" },
              { name: "Marcus Lee", meta: "joined 9:14 · 46 min" },
              { name: "Guest", meta: "no email · 38 min" },
              { name: "Marcus Lee", meta: "rejoined 9:52 · 8 min" },
            ]}
            legend={[
              {
                title: "Email shows for signed-in users",
                desc: "An email appears only when the attendee was signed in to a Zoom account.",
              },
              {
                title: "Join / leave times are logged",
                desc: "Each row carries a join time, a leave time, and a duration in minutes.",
              },
              {
                title: "Guests have no email",
                desc: "Anyone not signed in shows as “Guest” with a blank email field.",
              },
              {
                title: "Rejoins are separate rows",
                desc: "Leaving and rejoining creates a duplicate row, so one person can appear twice.",
              },
            ]}
            caption="Anatomy of a Zoom Usage report row by row."
            ariaLabel="Mock Zoom Usage report panel beside a legend explaining that emails show only for signed-in users, join and leave times are logged, guests have no email, and rejoins create duplicate rows."
          />

          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              The in-meeting <strong>Participants</strong> panel is a{" "}
              <em>live</em> view only. It shows who is currently in the call, but
              it is <strong>not saved or exported</strong> once the meeting ends
              &mdash; use the Usage report for a record you can keep.
            </p>
          </div>

          <h2 id="free">Can I see who attended on the free plan?</h2>
          <p>
            <strong>No.</strong> Usage and Registration reports require a{" "}
            <strong>paid Zoom account</strong> &mdash; Pro, Business, Enterprise,
            Education, or API. Free Basic accounts cannot open the Usage report at
            all. Beyond plan, access is also gated by role: you must be one of the
            following.
          </p>
          <ul>
            <li>
              The <strong>meeting host</strong>, who can pull reports for their
              own meetings.
            </li>
            <li>
              An <strong>account owner or admin</strong>, who can pull reports
              across the whole account.
            </li>
            <li>
              A user with a <strong>custom role</strong> that has the{" "}
              <strong>&ldquo;Usage Reports&rdquo;</strong> permission switched on.
            </li>
          </ul>
          <p>
            If the Reports menu is missing or empty when you expect data, it&rsquo;s
            almost always a plan or role gate &mdash; not a bug. On a free plan,
            your only option is to note attendance live from the Participants
            panel during the call.
          </p>

          <h2 id="retention">How long are Zoom reports kept?</h2>
          <p>
            Zoom keeps meeting and usage data for the{" "}
            <strong>last 15 months</strong>, and you can{" "}
            <strong>search up to one month at a time</strong>. So a meeting from
            over a year ago is gone, and you can&rsquo;t pull a six-month span in
            one query &mdash; you&rsquo;d step through it month by month. Other
            report types age out faster:
          </p>
          <ul>
            <li>
              <strong>Registration reports</strong> are deleted when the meeting
              ID is removed &mdash; roughly 30 days after the scheduled date.
            </li>
            <li>
              <strong>Poll reports</strong> persist for up to 12 months.
            </li>
          </ul>
          <p>
            The safe habit is to <strong>export the CSV soon after each
            meeting</strong> rather than relying on Zoom to hold it.
          </p>

          <h2 id="gotchas">What catches people out?</h2>
          <p>
            A few quirks regularly surprise people reading a Zoom Usage report:
          </p>
          <ul>
            <li>
              <strong>~15-minute delay.</strong> A meeting&rsquo;s report
              isn&rsquo;t available immediately &mdash; expect roughly a
              15-minute lag before it appears.
            </li>
            <li>
              <strong>Rejoins become duplicate rows.</strong> If someone leaves
              and rejoins, they show up as separate rows with different join and
              leave times. Sum the durations per person to get true attendance.
            </li>
            <li>
              <strong>Guests have no email.</strong> Non-signed-in attendees
              appear as &ldquo;Guest&rdquo; with a blank email, so you can&rsquo;t
              always match a row to a known person.
            </li>
            <li>
              <strong>Time zone is the host&rsquo;s.</strong> Report timestamps
              use the <em>host account&rsquo;s</em> time zone, not yours &mdash;
              worth checking before you read late arrivals off the join times.
            </li>
          </ul>

          <h2 id="meet">What about Google Meet?</h2>
          <p>
            Zoom&rsquo;s reports are solid once you&rsquo;re on the right plan, but
            Google Meet works very differently &mdash; its built-in attendance
            report is limited to certain paid editions and offers no late flags or
            cross-meeting history. If your meetings live on Meet,{" "}
            <a href="/">Trackr</a> is the easiest fix: a free extension that
            checks people off automatically, flags late arrivals, and exports to
            CSV, Sheets, or PDF &mdash; on any account, free or paid. See our{" "}
            <a href="/blog/how-to-track-attendance-in-google-meet">
              guide to tracking attendance in Google Meet
            </a>{" "}
            for the full walkthrough.
          </p>

          <CtaBand
            title={
              <>
                On Google Meet instead? <em>Track it automatically.</em>
              </>
            }
            sub="Install Trackr and your next Google Meet is tracked for you — joins, leaves, late arrivals, all exportable. Free, local-only, no sign-up."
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
                href: "/blog/who-attended-microsoft-teams-meeting",
                title: "How to see who attended a Microsoft Teams meeting",
                note: "Teams",
              },
              {
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "Google Meet",
              },
              {
                href: "/blog/best-ways-to-track-online-meeting-attendance-2026",
                title: "Best ways to track online meeting attendance in 2026",
                note: "Roundup",
              },
            ]}
          />
        </div>
      </article>

      <Footer />
    </>
  );
}
