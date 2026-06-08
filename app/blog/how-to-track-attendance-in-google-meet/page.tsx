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
    a: "Sometimes. Google Meet can generate an attendance report automatically, but only on certain paid Workspace and Education editions, and only after an administrator turns the feature on. On free accounts there is no built-in attendance record, which is why most people use a manual method or a browser extension.",
  },
  {
    q: "How do I see the Google Meet attendance report?",
    a: "If your edition supports it and an admin has enabled it, the meeting host receives the attendance report by email as a CSV/Sheets attachment shortly after a meeting that had five or more participants. There is no live in-call view of the final report.",
  },
  {
    q: "Can I track attendance in Google Meet for free?",
    a: "Yes. You can take attendance manually by screenshotting the participant list, or you can install a free extension like Trackr that checks names off automatically as people join and leave, then exports to CSV, Google Sheets, or PDF.",
  },
  {
    q: "What's the easiest way to track Google Meet attendance?",
    a: "For most teachers, coaches, and facilitators the easiest method is a one-click extension: it removes the manual step entirely, captures join/leave times and late arrivals, and keeps a history across meetings so you can export summaries later.",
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
              <span>Updated June 2026</span>
              <span className="dot" />
              <span>{meta.readMins} min read</span>
            </div>
          </div>
        </div>

        <div className="wrap article-wrap prose">
          <p className="lead">
            If you run a class, cohort, or group on Google Meet, you&apos;ve
            probably wondered <strong>how to track attendance in Google Meet</strong>{" "}
            without babysitting a notebook. The short answer: you have three
            real options, and which one fits depends on your account and how
            much manual work you&apos;ll tolerate. Here&apos;s each, start to
            finish.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#built-in">Option 1 — Google Meet&apos;s built-in report</a>
              </li>
              <li>
                <a href="#manual">Option 2 — The manual method</a>
              </li>
              <li>
                <a href="#extension">Option 3 — A free attendance extension</a>
              </li>
              <li>
                <a href="#compare">Which should you use?</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="built-in">Option 1 — Google Meet&apos;s built-in attendance report</h2>
          <p>
            Google Meet <em>can</em> email the host an attendance report after a
            call, but there are strings attached. <strong>Does Google Meet keep
            track of who attended automatically?</strong> Only on specific paid
            editions, and only if an administrator has enabled it.
          </p>
          <p>To use it, all of the following must be true:</p>
          <ul>
            <li>
              You&apos;re on a Google Workspace edition that includes attendance
              tracking (several Business, Enterprise, and Education tiers).
            </li>
            <li>
              A Workspace administrator has turned on attendance tracking for
              your organization.
            </li>
            <li>
              You are the meeting host, and the meeting had at least five
              participants.
            </li>
          </ul>
          <p>
            When those line up, Google emails the host a CSV/Google Sheets
            attendance report a few minutes after the meeting ends, listing
            names, join times, and total time in the call.
          </p>
          <blockquote>
            The catch: there&apos;s no late flag, no cross-meeting history, no
            early-leaver view, and nothing at all on free accounts.
          </blockquote>

          <h2 id="manual">Option 2 — The manual method (free, but tedious)</h2>
          <p>
            On any account you can <strong>track attendance in Google Meet</strong>{" "}
            by hand:
          </p>
          <ol>
            <li>
              Open the <strong>People</strong> panel (the participants icon) to
              see everyone in the call.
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
              The manual method misses late arrivals and early leavers unless
              you&apos;re watching the panel the whole time — which defeats the
              point of paying attention to your group.
            </p>
          </div>

          <h2 id="extension">Option 3 — A free attendance extension (the one-click answer)</h2>
          <p>
            A browser extension removes the manual step entirely. Install it
            once and every Google Meet you open is tracked automatically. This
            is what <a href="/">Trackr</a> does:
          </p>
          <ol>
            <li>Add Trackr to Chrome from the Chrome Web Store (free).</li>
            <li>
              Start or join your Google Meet as normal — Trackr checks each
              person off as they join and notes when they leave.
            </li>
            <li>
              Rename the meeting (&ldquo;abc-defg-hij&rdquo; →
              &ldquo;Tuesday Cohort&rdquo;), fix any nicknames, and export to
              CSV, Google Sheets, or PDF.
            </li>
          </ol>
          <p>
            Because it keeps a history across meetings, you also get late-arrival
            flags, early-leaver detection, and weekly summaries — none of which
            the built-in report offers. And it works on any account, free or
            paid.
          </p>

          <h2 id="compare">Which should you use?</h2>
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
          <p>
            If your school or company already pays for an eligible Workspace
            edition and you only need a basic record, the built-in report is
            fine. For everyone else — and anyone who wants late flags and
            history — a free extension is the least-effort, most-complete option.
          </p>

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
