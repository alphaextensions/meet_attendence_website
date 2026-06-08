import type { Metadata } from "next";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import CtaBand from "../../components/CtaBand";
import RelatedPosts from "../../components/RelatedPosts";
import JsonLd from "../../components/JsonLd";
import { CHROME_URL } from "../../lib/site";
import { blogPosts } from "../../lib/content";
import {
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "../../lib/schema";
import type { FaqItem } from "../../lib/faq";

const meta = blogPosts.find(
  (p) => p.path === "/blog/teams-meeting-attendance-report"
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
    q: "How long is the Teams attendance report available to download?",
    a: "Inside the meeting, the live attendance tab is only there while the call is running. The downloadable post-meeting report is attached to the meeting event in your Teams calendar and chat, and organizers can usually retrieve it for several weeks afterward. The exact retention is set by your admin, so export and save the CSV somewhere permanent if you need a long-term record.",
  },
  {
    q: "Why can't I see the attendance report in my Teams meeting?",
    a: "The most common reason is that an administrator has turned the engagement report off in the Teams admin center meeting policy (the AllowEngagementReport setting). Only the organizer and co-organizers can see the report, it does not appear for ad-hoc calls in some configurations, and policy changes can take a day or two to apply to your account. If you are the organizer and still see nothing, ask your IT admin to confirm the policy.",
  },
  {
    q: "Does the Teams attendance report show how long each person stayed?",
    a: "Yes. The downloaded report lists a first-join time, a last-leave time, and a total in-meeting duration for every participant, plus a separate action log of each individual join and leave event. That makes it easy to spot people who dropped and rejoined or who left early.",
  },
  {
    q: "Is there an equivalent attendance report for Google Meet?",
    a: "Google Meet has a built-in attendance report on some paid Workspace and Education editions, but it is far more limited and unavailable on free accounts. For full, automatic attendance on any Google Meet account, a free extension like Trackr produces a similar report — names, join and leave times, durations, and exports — without an admin policy.",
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
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: "Teams attendance report", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: "Teams attendance report" },
        ]}
      />

      <article className="article">
        <div className="wrap">
          <div className="subhero" style={{ padding: "12px 0 0" }}>
            <span className="eyebrow">complete guide</span>
            <h1>{meta.heading}</h1>
            <div className="meta-line">
              <span>Updated June 2026</span>
              <span className="dot" />
              <span>{meta.readMins} min read</span>
            </div>
          </div>
        </div>

        <div className="wrap article-wrap prose">
          <p className="lead">
            The <strong>Teams meeting attendance report</strong> is the
            built-in record Microsoft Teams keeps of who joined a call, when
            they arrived, and how long they stayed. It&apos;s genuinely useful
            once you know where it lives — but it also has a few rules and blind
            spots that trip people up. This guide covers downloading it during
            and after a meeting, reading every column, turning it on org-wide,
            and where it falls short.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#download">How to download the report</a>
              </li>
              <li>
                <a href="#columns">Reading every column</a>
              </li>
              <li>
                <a href="#tab-vs-report">Attendance tab vs. downloaded report</a>
              </li>
              <li>
                <a href="#admin">Enabling it org-wide (admin)</a>
              </li>
              <li>
                <a href="#retention">Retention &amp; where the file lives</a>
              </li>
              <li>
                <a href="#limits">Limitations</a>
              </li>
              <li>
                <a href="#compare">Attendance tab vs. report vs. third-party</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="download">How to download the attendance report</h2>
          <p>
            There are two moments you can grab attendance from Teams, and they
            behave differently.
          </p>
          <p>
            <strong>During the meeting</strong> — open the{" "}
            <strong>People</strong> panel from the meeting controls, click the
            three-dot <em>More actions</em> menu at the top of the panel, and
            choose <strong>Download attendance</strong>. Teams saves a CSV of
            everyone who has joined so far straight to your Downloads folder.
            You can do this repeatedly as the call goes on.
          </p>
          <p>
            <strong>After the meeting</strong> — go to your Teams{" "}
            <strong>Calendar</strong>, open the meeting event (or its chat),
            and select the <strong>Attendance</strong> tab. From there you can
            view a summary and download the full report as a CSV. For recurring
            meetings, each occurrence has its own separate report. Only the
            organizer and co-organizers can see and download it.
          </p>
          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              The in-call download captures attendance <em>up to that moment</em>
              . The post-meeting report is the complete, final record — including
              everyone&apos;s last-leave time — so it&apos;s the one you want for
              an official log.
            </p>
          </div>

          <h2 id="columns">Reading every column in the report</h2>
          <p>
            The downloaded CSV has two parts: a summary block at the top, then a
            participant table. Here&apos;s what each field means.
          </p>
          <ul>
            <li>
              <strong>Name</strong> — the display name the person used in the
              meeting. Guests appear with whatever name they typed.
            </li>
            <li>
              <strong>First join</strong> — the timestamp of their earliest
              join. Compare this to the scheduled start to flag late arrivals.
            </li>
            <li>
              <strong>Last leave</strong> — the timestamp of their final exit.
              Compare to the end time to catch early leavers.
            </li>
            <li>
              <strong>In-meeting duration</strong> — total time actually
              connected. If someone dropped and rejoined, this sums all their
              sessions, so it can be shorter than the gap between first join and
              last leave.
            </li>
            <li>
              <strong>Role</strong> — Organizer, Presenter, or Attendee, as set
              in the meeting.
            </li>
            <li>
              <strong>Participant ID (UPN)</strong> — the user principal name or
              internal identifier Teams uses to distinguish accounts.
            </li>
            <li>
              <strong>Email</strong> — the address tied to the account, where
              one is available (often blank for anonymous guests).
            </li>
            <li>
              <strong>Action</strong> — in the detailed activity rows, each line
              is a <em>Joined</em> or <em>Left</em> event with its own
              timestamp, so you can reconstruct exactly when each person came and
              went.
            </li>
          </ul>

          <h2 id="tab-vs-report">
            The in-meeting attendance tab vs. the post-meeting report
          </h2>
          <p>
            These two are easy to confuse. The{" "}
            <strong>in-meeting attendance tab</strong> (the live People panel and
            its mid-call download) is a snapshot of the call as it&apos;s
            happening — handy for a quick headcount, but incomplete because the
            meeting isn&apos;t over yet.
          </p>
          <p>
            The <strong>post-meeting attendance report</strong> is generated when
            the call ends and is stored against the meeting event. It includes
            final leave times, accurate total durations, and the full join/leave
            activity log. If you&apos;re keeping attendance for a class, a
            compliance record, or a billing log, always use the post-meeting
            report rather than the live snapshot. For a broader walkthrough of
            finding it, see{" "}
            <a href="/blog/who-attended-microsoft-teams-meeting">
              how to see who attended a Microsoft Teams meeting
            </a>
            .
          </p>

          <h2 id="admin">Enabling the report org-wide (for admins)</h2>
          <p>
            If organizers in your tenant don&apos;t see an attendance option at
            all, it&apos;s almost always a policy setting. An administrator
            controls this from the <strong>Teams admin center</strong>:
          </p>
          <ol>
            <li>
              Go to <strong>Meetings → Meeting policies</strong> and open the
              policy assigned to your users (Global, or a custom policy).
            </li>
            <li>
              Find the <strong>Attendance and engagement report</strong> setting
              — internally this is the{" "}
              <strong>AllowEngagementReport</strong> control.
            </li>
            <li>
              Set it to turn attendance reports on, and choose whether they
              include identifying details for anonymous and guest participants.
            </li>
            <li>Save the policy and assign it to the relevant users or groups.</li>
          </ol>
          <p>
            Admins who prefer PowerShell can set the same value with{" "}
            <code>Set-CsTeamsMeetingPolicy -AllowEngagementReport Enabled</code>.
            Policy changes can take a few hours to a day or two to propagate, so
            don&apos;t expect the report to appear instantly after flipping it
            on.
          </p>

          <h2 id="retention">Retention &amp; where the file lives</h2>
          <p>
            The post-meeting report isn&apos;t emailed to you the way some other
            platforms do it. It lives <strong>inside Teams</strong>, attached to
            the meeting event in your calendar and surfaced in the meeting chat.
            From the Attendance tab you download it as a CSV to your own device.
          </p>
          <p>
            How long it stays retrievable inside Teams depends on your
            organization&apos;s configuration, but it is not permanent — older
            reports eventually age out. The reliable move is to{" "}
            <strong>download and archive the CSV yourself</strong> right after
            each meeting if the record matters, rather than relying on Teams to
            keep it forever.
          </p>

          <h2 id="limits">Limitations to know about</h2>
          <p>
            The report is solid for standard internal meetings, but watch for
            these gaps:
          </p>
          <ul>
            <li>
              <strong>Large meetings</strong> — very large calls and broadcasts
              may cap the attendance detail or split it, so the report
              isn&apos;t always exhaustive for huge audiences.
            </li>
            <li>
              <strong>Webinars vs. standard meetings</strong> — Teams webinars
              have their own registration and attendance reporting that differs
              from the standard meeting report; the columns and export flow
              aren&apos;t identical.
            </li>
            <li>
              <strong>Guests &amp; anonymous joiners</strong> — external guests
              and anonymous participants may show with limited or missing email
              and identity fields, and whether they appear at all can be governed
              by the same admin policy.
            </li>
            <li>
              <strong>Organizer-only access</strong> — attendees can&apos;t pull
              the report, and if the original organizer is unavailable, retrieval
              can be awkward.
            </li>
            <li>
              <strong>No cross-meeting view</strong> — there&apos;s no built-in
              way to roll many meetings into a single attendance summary; that
              stitching is on you.
            </li>
          </ul>

          <h2 id="compare">Attendance tab vs. report vs. third-party</h2>
          <table className="compare">
            <thead>
              <tr>
                <th>&nbsp;</th>
                <th>In-meeting tab</th>
                <th>Downloaded report</th>
                <th>Third-party tool</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b>Final leave times &amp; durations</b>
                </td>
                <td className="no">No</td>
                <td className="yes">Yes</td>
                <td className="yes">Yes</td>
              </tr>
              <tr>
                <td>
                  <b>Full join/leave activity log</b>
                </td>
                <td className="no">Partial</td>
                <td className="yes">Yes</td>
                <td className="yes">Yes</td>
              </tr>
              <tr>
                <td>
                  <b>Works without admin policy</b>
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
                  <b>Late / early-leave flags</b>
                </td>
                <td className="no">No</td>
                <td className="no">Manual</td>
                <td className="yes">Yes</td>
              </tr>
            </tbody>
          </table>
          <p>
            For most Teams organizers the downloaded report is the right tool —
            assuming the policy is on. If you need it across many meetings,
            without depending on an admin, or with automatic late flags, a
            dedicated tracker fills the gap. We compared the options across
            platforms in{" "}
            <a href="/blog/best-ways-to-track-online-meeting-attendance-2026">
              the best ways to track online meeting attendance in 2026
            </a>
            .
          </p>

          <CtaBand
            title={
              <>
                On Google Meet instead? Track it <em>automatically.</em>
              </>
            }
            sub="Trackr gives Google Meet the report Teams has — names, join & leave times, durations, exports — on any account, free and local-only."
          />

          <p>
            One last note for anyone who lives in <strong>Google Meet</strong>{" "}
            rather than Teams: Google&apos;s built-in attendance is limited and
            unavailable on free accounts. <a href="/">Trackr</a> produces a
            similar automatic attendance report — checking each person off as
            they join and leave, capturing durations and late arrivals, and
            exporting to CSV, Google Sheets, or PDF. See the{" "}
            <a href="/blog/google-meet-attendance-tracker">
              Google Meet attendance tracker guide
            </a>{" "}
            for the full picture.
          </p>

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
                href: "/blog/best-ways-to-track-online-meeting-attendance-2026",
                title: "The best ways to track online meeting attendance in 2026",
                note: "Roundup",
              },
              {
                href: "/blog/google-meet-attendance-tracker",
                title: "Google Meet attendance tracker: the complete guide",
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
