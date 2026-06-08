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
    a: "Only the meeting organizer and any co-organizers can open or download the attendance report. Regular presenters and attendees don't get access. If you weren't the one who scheduled the meeting, you'll need to ask the organizer to share the report with you.",
  },
  {
    q: "Does the Teams attendance report show join and leave times?",
    a: "Yes. The report lists each participant's name, the time they joined, the time they left, and their total in-meeting duration. If someone left and rejoined, you'll usually see multiple join/leave rows for that person, which is handy for spotting who dropped out mid-call.",
  },
  {
    q: "How long does Microsoft Teams keep the attendance report?",
    a: "The in-app report attached to the meeting (under chat or the meeting details) is available for a limited window — typically until the meeting record ages out, often around 90 days depending on your organization's settings. Download the CSV soon after the meeting if you need a permanent copy.",
  },
  {
    q: "Why can't I find the attendance report for my Teams meeting?",
    a: "A few reasons: you're not the organizer or a co-organizer, your admin has the attendance feature turned off, the meeting was an instant “Meet now” or channel meeting where reporting behaves differently, or too little time has passed for the post-meeting report to generate. Check your role and your organization's policy first.",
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
              <span>Updated June 2026</span>
              <span className="dot" />
              <span>{meta.readMins} min read</span>
            </div>
          </div>
        </div>

        <div className="wrap article-wrap prose">
          <p className="lead">
            Wondering <strong>who attended a Microsoft Teams meeting</strong>?
            Teams keeps a proper attendance report — you just have to know where
            to look. You can grab it <em>during</em> the call or pull it{" "}
            <em>after</em> everyone has left, and it shows exactly when each
            person joined and dropped off. Here&apos;s how to find it both ways,
            who&apos;s allowed to open it, and where it falls short.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#during">Get the report during the meeting</a>
              </li>
              <li>
                <a href="#after">Get the report after the meeting</a>
              </li>
              <li>
                <a href="#access">Who can access it &amp; what&apos;s inside</a>
              </li>
              <li>
                <a href="#limits">Limitations to know</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="during">Get the report while the meeting is still running</h2>
          <p>
            The fastest way to capture attendance is to download it before the
            call ends, while everyone is still in the room:
          </p>
          <ol>
            <li>
              Open the <strong>People</strong> panel by clicking{" "}
              <strong>Participants</strong> in the meeting controls.
            </li>
            <li>
              At the top of that panel, click the <strong>More actions</strong>{" "}
              menu — the <strong>&hellip;</strong> icon.
            </li>
            <li>
              Choose <strong>Download attendance list</strong>. Teams saves a
              CSV to your Downloads folder right away.
            </li>
          </ol>
          <p>
            This is the most reliable route, especially if your organization
            ages out reports quickly — you walk away with the file in hand.
          </p>

          <h2 id="after">Get the report after the meeting ends</h2>
          <p>
            If the call is already over, the attendance report is still attached
            to the meeting in a few places:
          </p>
          <ul>
            <li>
              <strong>Meeting chat:</strong> open the chat for that meeting and
              look for an attendance report card; download the CSV from there.
            </li>
            <li>
              <strong>Calendar / meeting details:</strong> open the event in your
              Teams or Outlook calendar and check the{" "}
              <strong>Attendance</strong> tab inside the meeting details for a
              per-occurrence report.
            </li>
            <li>
              <strong>Recurring meetings:</strong> the Attendance tab keeps a
              separate report for each occurrence, so pick the right date.
            </li>
          </ul>
          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              The post-meeting report can take a few minutes to generate. If the
              Attendance tab looks empty right after the call, give it a moment
              and refresh before assuming something went wrong.
            </p>
          </div>

          <h2 id="access">Who can access it — and what&apos;s inside</h2>
          <p>
            Attendance reports aren&apos;t for everyone in the room. Only the{" "}
            <strong>meeting organizer</strong> and any{" "}
            <strong>co-organizers</strong> can open or download them. Presenters
            and attendees won&apos;t see the option, so if you need the data and
            you didn&apos;t schedule the meeting, ask whoever did.
          </p>
          <p>Each report typically includes:</p>
          <ul>
            <li>Every participant&apos;s display name.</li>
            <li>The time each person joined the meeting.</li>
            <li>The time each person left.</li>
            <li>Total in-meeting duration per person.</li>
            <li>
              A summary line for the meeting itself — title, start time, and
              total participant count.
            </li>
          </ul>
          <p>
            Because join and leave times are stamped, you can spot late arrivals
            and early leavers, and rejoins show up as additional rows. For a
            deeper walkthrough of every column, see our{" "}
            <a href="/blog/teams-meeting-attendance-report">
              complete guide to the Teams attendance report
            </a>
            .
          </p>

          <h2 id="limits">Limitations worth knowing</h2>
          <p>
            The built-in report covers the basics well, but it has real edges:
          </p>
          <ul>
            <li>
              <strong>Role-gated:</strong> only organizers and co-organizers can
              reach it — there&apos;s no self-serve view for attendees.
            </li>
            <li>
              <strong>Admin-dependent:</strong> a Teams administrator can disable
              attendance reporting entirely, in which case the option simply
              won&apos;t appear.
            </li>
            <li>
              <strong>Retention is finite:</strong> in-app reports age out
              (often around 90 days), so download a copy if you need to keep it.
            </li>
            <li>
              <strong>Channel vs. scheduled meetings:</strong> reporting is most
              consistent for scheduled meetings. Channel meetings and quick{" "}
              &ldquo;Meet now&rdquo; calls can behave differently or skip the
              report.
            </li>
            <li>
              <strong>No cross-meeting history:</strong> each report stands
              alone. There&apos;s no built-in roll-up of who&apos;s been showing
              up across a recurring series.
            </li>
          </ul>

          <h2 id="meet">What if your meetings are on Google Meet instead?</h2>
          <p>
            If you only landed here because someone said &ldquo;just check the
            Teams report&rdquo; — but your classes, cohorts, or sessions actually
            run on <strong>Google Meet</strong> — that report won&apos;t help
            you. Google Meet&apos;s built-in attendance only exists on certain
            paid Workspace editions, and nothing at all on free accounts.
          </p>
          <p>
            That&apos;s the gap <a href="/">Trackr</a> fills. It&apos;s a free
            Chrome extension that auto-tracks who joins your Google Meet, notes
            when they arrive and leave, flags late arrivals, keeps a history
            across meetings, and exports to CSV, Google Sheets, or PDF — on any
            account, paid or free.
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
