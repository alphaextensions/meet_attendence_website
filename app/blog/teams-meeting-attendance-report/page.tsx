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
    a: "The live attendance tab is only there while the call is running. The downloadable post-meeting report appears about five minutes after the meeting ends, attached to the meeting event and its chat in Teams. Microsoft does not publish a fixed retention window for standard meetings, and if the organizer leaves the organization the report is permanently deleted — so download and archive the CSV yourself if you need a long-term record.",
  },
  {
    q: "Why can't I see the attendance report in my Teams meeting?",
    a: "The most common reason is that an administrator turned the report off in the Teams admin center meeting policy (the Attendance and engagement report setting, AllowEngagementReport in PowerShell). Only organizers and co-organizers can open the report. Co-organizers see it only for Teams-scheduled events, not Outlook-created or channel meetings. Policy changes can also take a few hours to a day to apply to your account.",
  },
  {
    q: "Does the Teams attendance report show how long each person stayed?",
    a: "Yes. The downloaded report lists a first-join time, a last-leave time, and a total in-meeting duration for every participant, plus a detailed log of each individual join and leave event. That makes it easy to spot people who dropped and rejoined or who left early. It now also includes an engagement section covering reactions, raised hands, camera and mic use, and Q&A.",
  },
  {
    q: "Is there an equivalent attendance report for Google Meet?",
    a: "Google Meet has a built-in attendance report on some paid Workspace and Education editions, but it is more limited and unavailable on free accounts. For full, automatic attendance on any Google Meet account, a free extension like Trackr produces a similar report — names, join and leave times, durations, and exports — without an admin policy.",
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
              The <strong>Teams meeting attendance report</strong> is the
              built-in record of who joined a call, when they arrived, and how
              long they stayed. Organizers download it during the meeting from
              the Participants pane, or after it ends from the meeting&apos;s
              Attendance tab as a CSV file.
            </p>
          </QuickAnswer>

          <KeyTakeaways
            items={[
              <>
                It is now a unified <strong>attendance + engagement report</strong>
                {" "}
                — join and leave times, durations, plus reactions, raised hands,
                camera, mic, and Q&amp;A activity.
              </>,
              <>
                Download it live from <strong>People &rarr; More actions &rarr;
                Download attendance list</strong>, or roughly five minutes after
                the call ends from the <strong>Attendance</strong> tab.
              </>,
              <>
                Only <strong>organizers and co-organizers</strong> can open it;
                an admin policy must allow it, and it is on by default.
              </>,
              <>
                Calls over <strong>120 participants</strong> show only some
                attendees in the during-meeting view — the post-meeting CSV is
                the complete record.
              </>,
            ]}
          />

          <PostHero
            tag="Microsoft Teams"
            title={<>Who joined, when, and how long they stayed</>}
            rows={[
              { name: "Priya Sharma", state: "ok" },
              { name: "Marco Bianchi", state: "late" },
              { name: "Dana Olsson", state: "ok" },
              { name: "Guest (anonymous)", state: "no" },
            ]}
            accent="sky"
            ariaLabel="Illustration of a Teams attendance report listing attendees with on-time, late, and absent states"
          />

          <p className="lead">
            The <strong>Teams meeting attendance report</strong> is genuinely
            useful once you know where it lives — but it also has a few rules and
            blind spots that trip people up. This guide covers downloading it
            during and after a meeting, what is actually inside, how admins turn
            it on or off, and where it falls short.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#download">How do I download the report?</a>
              </li>
              <li>
                <a href="#contents">What&apos;s in the report?</a>
              </li>
              <li>
                <a href="#tab-vs-report">Attendance tab vs. downloaded report</a>
              </li>
              <li>
                <a href="#admin">How do admins turn the report on or off?</a>
              </li>
              <li>
                <a href="#limits">What are the limits?</a>
              </li>
              <li>
                <a href="#compare">Tab vs. report vs. third-party</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="download">How do I download the Teams attendance report?</h2>
          <p>
            Open the meeting&apos;s <strong>Attendance</strong> tab and click
            Download — that is the short version. There are two moments you can
            grab attendance, and they behave differently.
          </p>
          <p>
            <strong>During the meeting</strong> — in the meeting controls, open{" "}
            <strong>People</strong> to reveal the Participants pane, click the
            three-dot <em>More actions</em> menu at the top, and choose{" "}
            <strong>Download attendance list</strong>. Teams saves a CSV of
            everyone who has joined so far. You can repeat this as the call goes
            on, and it gives you a live, running snapshot.
          </p>
          <p>
            <strong>After the meeting</strong> — about five minutes after the
            call ends, open the meeting (or its <strong>Chat</strong>), select
            the <strong>Attendance</strong> tab, and Download. The file is a{" "}
            <code>.csv</code>. For <strong>webinars</strong>, the path differs:
            go to <strong>Calendar &rarr; select the webinar &rarr; View event
            &rarr; Manage event &rarr; Attendance tab &rarr; Download</strong>.
            For recurring meetings, each occurrence has its own report.
          </p>

          <StepFlow
            steps={[
              {
                title: "Open People",
                desc: "In the meeting controls, click People to show the Participants pane.",
              },
              {
                title: "More actions",
                desc: "Click the three-dot menu (…) at the top of the pane.",
              },
              {
                title: "Download attendance list",
                desc: "Teams saves a live CSV of everyone who has joined so far.",
              },
              {
                title: "After it ends",
                desc: "Five minutes later, the meeting's Attendance tab holds the complete CSV.",
              },
            ]}
            caption="Downloading attendance during a meeting, then collecting the complete report after it ends."
            accent="sky"
            ariaLabel="Four-step flow showing how to download the Teams attendance report during and after a meeting"
          />

          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              The in-call download captures attendance <em>up to that moment</em>
              . The post-meeting report is the complete, final record — including
              everyone&apos;s last-leave time and the full engagement section —
              so it&apos;s the one you want for an official log.
            </p>
          </div>

          <h2 id="contents">What&apos;s in the report?</h2>
          <p>
            For every attendee, the report records a <strong>first-join
            time</strong>, a <strong>last-leave time</strong>, and a total{" "}
            <strong>in-meeting duration</strong>, alongside their role and a
            detailed log of each individual join and leave event. If someone
            dropped and rejoined, the duration sums all their sessions, so it can
            be shorter than the gap between first join and last leave.
          </p>
          <p>
            Microsoft has merged attendance with engagement into a single{" "}
            <strong>attendance + engagement report</strong> that now spans
            meetings, webinars, and town halls. Beyond timing, the engagement
            section counts how many people <strong>unmuted</strong>, turned on
            their <strong>camera</strong>, <strong>raised a hand</strong>, used
            each <strong>reaction</strong>, and participated in{" "}
            <strong>Q&amp;A</strong>. Identity fields such as a name and email
            appear where available, though anonymous guests are often blank.
          </p>
          <p>
            Microsoft does not publish verbatim CSV column headers for standard
            meetings, so treat the fields above as a description of what you get
            rather than an exact header list. (Fixed headers like Session Id or
            Participant Id exist only for the separate live-event engagement
            report, which is a different feature.)
          </p>

          <AnnotatedPanel
            title="Attendance + engagement report"
            badge="CSV"
            rows={[
              { name: "Name", meta: "display name" },
              { name: "First join", meta: "09:58" },
              { name: "Last leave", meta: "11:02" },
              { name: "In-meeting duration", meta: "1h 04m" },
              { name: "Engagement", meta: "camera · raised hand · Q&A" },
            ]}
            legend={[
              {
                title: "Name",
                desc: "The display name each person used; guests show whatever they typed.",
              },
              {
                title: "First join",
                desc: "Earliest join time — compare to the start to flag late arrivals.",
              },
              {
                title: "Last leave",
                desc: "Final exit time — compare to the end to catch early leavers.",
              },
              {
                title: "In-meeting duration",
                desc: "Total connected time, summed across any rejoins.",
              },
              {
                title: "Engagement",
                desc: "Counts of unmutes, camera-on, raised hands, reactions, and Q&A.",
              },
            ]}
            caption="What the unified attendance and engagement report captures per attendee. Field names are descriptive — Microsoft does not publish exact headers for standard meetings."
            accent="leaf"
            ariaLabel="Annotated mock of a Teams attendance and engagement report with a numbered legend explaining each field"
          />

          <h2 id="tab-vs-report">
            The in-meeting attendance tab vs. the downloaded report
          </h2>
          <p>
            These two are easy to confuse. The{" "}
            <strong>in-meeting attendance tab</strong> gives a live, running
            summary of the call as it&apos;s happening — handy for a quick
            headcount, but incomplete because the meeting isn&apos;t over yet.
          </p>
          <p>
            The <strong>downloaded post-meeting report</strong> is the complete
            record. It includes final leave times, accurate total durations, the
            full join/leave activity log, and the engagement section. If
            you&apos;re keeping attendance for a class, a compliance record, or a
            billing log, always use the post-meeting report rather than the live
            snapshot. For a broader walkthrough of finding it, see{" "}
            <a href="/blog/who-attended-microsoft-teams-meeting">
              how to see who attended a Microsoft Teams meeting
            </a>
            .
          </p>

          <h2 id="admin">How do admins turn the report on or off?</h2>
          <p>
            Admins control the report from a meeting policy in the{" "}
            <strong>Teams admin center</strong>, and it is{" "}
            <strong>on by default</strong>. If organizers in your tenant
            don&apos;t see an attendance option at all, it&apos;s almost always
            this policy:
          </p>
          <ol>
            <li>
              Go to <strong>Meetings &rarr; Meeting policies</strong> and open
              the policy assigned to your users (Global, or a custom policy).
            </li>
            <li>
              In the <strong>Meeting scheduling</strong> section, find the{" "}
              <strong>Attendance and engagement report</strong> setting. The
              options are <em>On, but organizers can turn it off</em> (the
              default), <em>Off</em>, and <em>On</em>.
            </li>
            <li>
              Use the related <strong>Include attendees in the report</strong>{" "}
              and <strong>Attendee information</strong> settings to control
              whether participant identities are listed.
            </li>
            <li>Save the policy and assign it to the relevant users or groups.</li>
          </ol>
          <p>
            In PowerShell the control is unchanged — it is still{" "}
            <code>-AllowEngagementReport</code> on{" "}
            <code>Set-CsTeamsMeetingPolicy</code>, accepting{" "}
            <code>Enabled</code>, <code>Disabled</code>, or{" "}
            <code>ForceEnabled</code>. Admins can also view participant details
            within 24 hours through the admin center, but they cannot open a
            report for a meeting they did not organize. Policy changes can take a
            few hours to a day to propagate.
          </p>
          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              An April 1, 2026 licensing change moved some report features that
              were previously part of Teams Premium into Teams Enterprise. That
              rollout is still in progress, so exactly which features you see can
              depend on your license and rollout stage.
            </p>
          </div>

          <h2 id="limits">What are the limits?</h2>
          <p>
            The report is solid for standard meetings, but watch for these gaps:
          </p>
          <ul>
            <li>
              <strong>Over 120 participants</strong> — the during-meeting report
              shows only <em>some</em> attendees on large calls. The
              post-meeting report is still complete, so rely on that one for big
              audiences.
            </li>
            <li>
              <strong>View-only and lobby users excluded</strong> — view-only
              attendees and anyone left un-admitted in the lobby do not appear in
              the report.
            </li>
            <li>
              <strong>Organizer-only access</strong> — attendees can&apos;t pull
              the report. Co-organizers can, but only for Teams-scheduled events
              — not Outlook-created or channel meetings.
            </li>
            <li>
              <strong>Deleted with the organizer</strong> — if the organizer
              leaves the organization, the report is permanently deleted.
              Microsoft does not state a fixed numeric retention window for
              standard meetings, so don&apos;t assume one.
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
                  <b>Complete on 120+ calls</b>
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
          <p className="muted" style={{ fontSize: "0.9em" }}>
            These answers carry FAQ structured data. Google retired FAQ rich
            results in May 2026, so this won&apos;t add stars to a search
            listing — we keep it because AI answer engines still read it to lift
            clean, sourced answers.
          </p>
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
