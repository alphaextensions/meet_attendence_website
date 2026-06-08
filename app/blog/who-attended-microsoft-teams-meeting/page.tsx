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
  (p) => p.path === "/blog/who-attended-microsoft-teams-meeting"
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
    q: "Who can see who attended a Microsoft Teams meeting?",
    a: "For standard meetings, only the meeting organizer and any co-organizers can open or download the attendance report. Presenters and attendees don't get access. If you didn't schedule the meeting, ask the organizer to share the report with you.",
  },
  {
    q: "Does the Teams attendance report show join and leave times?",
    a: "Yes. The report lists each attendee's name with their join time, leave time, and total in-meeting duration. If someone left and rejoined, you'll usually see multiple join/leave entries for that person, which makes it easy to spot who dropped out mid-call.",
  },
  {
    q: "How long until the attendance report is available after a meeting?",
    a: "The post-meeting report is usually ready about five minutes after the meeting ends. If the Attendance tab looks empty right after the call, wait a moment and refresh before assuming something went wrong.",
  },
  {
    q: "Why can't I find the attendance report for my Teams meeting?",
    a: "Common reasons: you're not the organizer or a co-organizer, your admin has attendance reporting turned off, or not enough time has passed for the post-meeting report to generate. Co-organizers also can't open reports for channel meetings or for events scheduled in Outlook rather than Teams.",
  },
  {
    q: "Are all attendees included in the report?",
    a: "Almost — with caveats. The post-meeting report includes everyone who was admitted, but view-only attendees aren't counted, and people who waited in the lobby and were never admitted are excluded. In meetings with more than 120 participants, the in-meeting report shows only some attendees, while the post-meeting report covers them all.",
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
            { name: "Who attended a Teams meeting", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: "Who attended a Teams meeting" },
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
              To see <strong>who attended a Microsoft Teams meeting</strong>,
              open the meeting&rsquo;s <strong>Attendance</strong> tab (in the
              event or the meeting chat) about five minutes after it ends and
              download the .csv report. Only the organizer and co-organizers can
              access it. During a live call, use{" "}
              <strong>People &rarr; &hellip; &rarr; Download attendance list</strong>.
            </p>
          </QuickAnswer>

          <PostHero
            tag="Microsoft Teams"
            title={<>Who attended this meeting?</>}
            rows={[
              { name: "Priya Anand", state: "ok" },
              { name: "Marcus Lee", state: "late" },
              { name: "Dana Cole", state: "ok" },
              { name: "Sam Okoro", state: "no" },
            ]}
            accent="sky"
            ariaLabel="Mock Microsoft Teams attendance panel showing four people: two joined on time, one joined late, and one did not attend."
          />

          <p className="lead">
            Teams keeps a proper attendance report for your meetings &mdash; you
            just have to know where to look. You can grab it <em>during</em> the
            call or pull it <em>after</em> everyone has left, and it shows
            exactly when each person joined and dropped off, plus how engaged the
            room was. Here&rsquo;s how to find it both ways, who&rsquo;s allowed
            to open it, and where it falls short.
          </p>

          <KeyTakeaways
            items={[
              <>
                <strong>During a meeting:</strong> People &rarr; More actions
                (&hellip;) &rarr; <em>Download attendance list</em>.
              </>,
              <>
                <strong>After a meeting:</strong> open the event or its chat
                &rarr; <em>Attendance</em> tab &rarr; Download. Ready about five
                minutes after the call ends; file format is .csv.
              </>,
              <>
                <strong>Access is limited:</strong> for standard meetings, only
                the organizer and co-organizers can open the report.
              </>,
              <>
                <strong>What&rsquo;s inside:</strong> per-attendee join/leave
                times and in-meeting duration, plus an engagement summary
                (unmutes, cameras, raised hands, reactions, Q&amp;A).
              </>,
              <>
                <strong>On Google Meet instead?</strong>{" "}
                <a href="/blog/how-to-track-attendance-in-google-meet">
                  Trackr gives you the same kind of automatic record
                </a>{" "}
                on any account.
              </>,
            ]}
          />

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#during">
                  How do I download the attendance report during a meeting?
                </a>
              </li>
              <li>
                <a href="#after">How do I get it after the meeting?</a>
              </li>
              <li>
                <a href="#access">Who can see the Teams attendance report?</a>
              </li>
              <li>
                <a href="#inside">What&rsquo;s inside the report?</a>
              </li>
              <li>
                <a href="#limits">What are the limitations?</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="during">
            How do I download the attendance report during a meeting?
          </h2>
          <p>
            While the call is still running, open the <strong>People</strong>{" "}
            button in the meeting controls, then use the{" "}
            <strong>More actions</strong> (&hellip;) menu at the top of the
            Participants pane and choose{" "}
            <strong>Download attendance list</strong>. Teams saves a .csv to your
            Downloads folder right away.
          </p>

          <StepFlow
            steps={[
              {
                title: "People",
                desc: "In the meeting controls, click People to open the Participants pane.",
              },
              {
                title: "More actions",
                desc: "At the top of the pane, open the … (More actions) menu.",
              },
              {
                title: "Download attendance list",
                desc: "Choose it; Teams writes a .csv to your Downloads folder instantly.",
              },
            ]}
            caption="Capturing attendance live, before anyone leaves the room."
            accent="sky"
            ariaLabel="Three-step flow to download the attendance list during a live Teams meeting: open People, open the More actions menu, then choose Download attendance list."
          />

          <p>
            This is the most reliable route if you want the file in hand the
            moment the meeting wraps. One caveat: in meetings with{" "}
            <strong>more than 120 participants</strong>, the in-meeting download
            shows only <em>some</em> attendees &mdash; the post-meeting report is
            the one that includes everyone.
          </p>

          <h2 id="after">How do I get it after the meeting?</h2>
          <p>
            Once the call is over, the report is attached to the meeting and
            usually ready about <strong>five minutes</strong> after it ends. Open
            the meeting or event and go to the <strong>Attendance</strong> tab,
            then Download &mdash; or open the past meeting&rsquo;s{" "}
            <strong>Chat</strong> and use the <strong>Attendance</strong> tab
            there. Either way the file is a .csv.
          </p>
          <ul>
            <li>
              <strong>From the event:</strong> open the meeting or event, select
              the <strong>Attendance</strong> tab, and click Download.
            </li>
            <li>
              <strong>From chat:</strong> open the past meeting&rsquo;s chat,
              switch to its <strong>Attendance</strong> tab, and download from
              there.
            </li>
            <li>
              <strong>Recurring meetings:</strong> the Attendance tab keeps a
              separate report for each occurrence, so pick the right date.
            </li>
          </ul>
          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              <strong>Webinars work differently.</strong> For a webinar, go to{" "}
              <strong>Calendar</strong> &rarr; select the webinar &rarr;{" "}
              <strong>View event</strong> &rarr; <strong>Manage event</strong>{" "}
              &rarr; the <strong>Attendance</strong> tab &rarr; Download.
            </p>
          </div>

          <h2 id="access">Who can see the Teams attendance report?</h2>
          <p>
            For standard meetings, only the <strong>organizer</strong> and any{" "}
            <strong>co-organizers</strong> can open or download the report.
            Presenters and attendees won&rsquo;t see the option, so if you need
            the data and you didn&rsquo;t schedule the meeting, ask whoever did.
          </p>
          <p>A few details that trip people up:</p>
          <ul>
            <li>
              <strong>Co-organizers, with limits:</strong> they can access the
              report only for events <em>scheduled in Teams</em> (not Outlook),
              and they can&rsquo;t open reports for channel meetings.
            </li>
            <li>
              <strong>Admins can&rsquo;t open a report they didn&rsquo;t
              organize.</strong>{" "}
              They can, however, look up participant details within 24 hours via
              the Teams admin center: <em>Users &rarr; Manage users</em> &rarr;
              the organizer &rarr; <em>Meetings &amp; calls</em> &rarr; the
              meeting or call ID &rarr; <em>Participant details</em>.
            </li>
          </ul>

          <h2 id="inside">What&rsquo;s inside the report?</h2>
          <p>
            The report tells you <strong>who attended</strong> and, for each
            person, when they joined, when they left, and their total in-meeting
            duration. Because join and leave times are stamped, you can spot late
            arrivals and early leavers, and rejoins show up as additional
            entries.
          </p>
          <p>
            It also includes an <strong>engagement section</strong> &mdash; a
            meeting-level summary of how many attendees unmuted, turned on their
            camera, raised a hand, used reactions, or took part in Q&amp;A. For a
            deeper walkthrough, see our{" "}
            <a href="/blog/teams-meeting-attendance-report">
              complete guide to the Teams attendance report
            </a>
            .
          </p>

          <AnnotatedPanel
            title="attendance-report.csv"
            badge="CSV"
            rows={[
              { name: "Priya Anand", meta: "joined 10:00 → left 11:02" },
              { name: "Marcus Lee", meta: "joined 10:14 → left 11:00" },
              { name: "Dana Cole", meta: "2 sessions · 58 min total" },
              { name: "Engagement summary", meta: "12 unmuted · 9 cameras" },
            ]}
            legend={[
              {
                title: "Attendee name",
                desc: "Each person who was admitted to the meeting.",
              },
              {
                title: "Join & leave times",
                desc: "When they entered and exited, stamped per session.",
              },
              {
                title: "In-meeting duration",
                desc: "Total time present; rejoins add extra entries.",
              },
              {
                title: "Engagement section",
                desc: "Counts of unmutes, cameras, raised hands, reactions, Q&A.",
              },
            ]}
            caption="A simplified view of what the .csv captures. Microsoft doesn't publish fixed column headers for standard meetings, so field names here are illustrative."
            accent="sky"
            ariaLabel="Mock Teams attendance CSV with four annotated rows: attendee name, join and leave times, in-meeting duration, and an engagement summary, each explained in a numbered legend."
          />

          <h2 id="limits">What are the limitations?</h2>
          <p>
            The built-in report covers the basics well, but it has real edges:
          </p>
          <ul>
            <li>
              <strong>Large meetings:</strong> with more than 120 participants,
              the in-meeting report shows only some attendees. The post-meeting
              report includes them all.
            </li>
            <li>
              <strong>View-only attendees aren&rsquo;t included</strong> in the
              report at all.
            </li>
            <li>
              <strong>Lobby no-shows are excluded:</strong> people who waited in
              the lobby and were never admitted don&rsquo;t appear.
            </li>
            <li>
              <strong>Role-gated:</strong> for standard meetings, only organizers
              and co-organizers can reach it &mdash; there&rsquo;s no self-serve
              view for attendees.
            </li>
            <li>
              <strong>Admin-dependent:</strong> a Teams administrator can disable
              attendance reporting entirely, in which case the option simply
              won&rsquo;t appear.
            </li>
            <li>
              <strong>Deleted if the organizer leaves:</strong> if the organizer
              leaves the organization, their meeting reports are permanently
              deleted. Download a copy if you need to keep it.
            </li>
          </ul>

          <h2 id="meet">What if your meetings are on Google Meet instead?</h2>
          <p>
            If you only landed here because someone said &ldquo;just check the
            Teams report&rdquo; &mdash; but your classes, cohorts, or sessions
            actually run on <strong>Google Meet</strong> &mdash; that report
            won&rsquo;t help you. Google Meet&rsquo;s built-in attendance only
            exists on certain paid Workspace editions, and nothing at all on free
            accounts.
          </p>
          <p>
            That&rsquo;s the gap{" "}
            <a href="/blog/how-to-track-attendance-in-google-meet">Trackr</a>{" "}
            fills. It&rsquo;s a free Chrome extension that auto-tracks who joins
            your Google Meet, notes when they arrive and leave, flags late
            arrivals, keeps a history across meetings, and exports to CSV, Google
            Sheets, or PDF &mdash; giving you a similar automatic record for Meet
            on any account, paid or free.
          </p>

          <CtaBand
            title={
              <>
                On Google Meet? Track it <em>automatically.</em>
              </>
            }
            sub="Install Trackr and get Teams-style attendance reports for Google Meet — joins, leaves, late flags, all exportable. Free, local-only, no sign-up."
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
                href: "/blog/teams-meeting-attendance-report",
                title: "Teams meeting attendance report: the complete guide",
                note: "Teams",
              },
              {
                href: "/blog/who-attended-zoom-meeting",
                title: "How to see who attended a Zoom meeting",
                note: "Zoom",
              },
              {
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "Google Meet",
              },
            ]}
          />
        </div>
      </article>

      <Footer />
    </>
  );
}
