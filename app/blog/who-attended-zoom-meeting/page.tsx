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
    q: "Can you see who attended a Zoom meeting after it ends?",
    a: "Yes, if you have the right plan and role. Go to Reports > Usage in the Zoom web portal, pick the date range, and open the meeting to see each participant with their join and leave times. The Usage report is available to account owners, admins, and licensed hosts on paid plans, and only within Zoom&rsquo;s retention window.",
  },
  {
    q: "Does the free Zoom plan show attendance reports?",
    a: "Basic (free) Zoom accounts generally do not include the Usage report. On a free plan your most reliable option is the in-meeting Participants panel during the call, or a manual record. For automatic, exportable attendance you would need a paid plan or a separate tool.",
  },
  {
    q: "Who can access Zoom attendance reports?",
    a: "Reporting is gated by role and plan. The account owner and admins can pull reports for the whole account, and a licensed host can usually see reports for their own meetings if the admin has granted reporting access. Free Basic users typically cannot.",
  },
  {
    q: "How do I see who registered for a Zoom webinar or meeting?",
    a: "If you turned on registration, open Reports > Meeting (or Webinar) and choose the Registration report. It lists everyone who signed up along with the details they entered. Pair it with the Usage report to compare who registered against who actually showed up.",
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
              <span>Updated June 2026</span>
              <span className="dot" />
              <span>{meta.readMins} min read</span>
            </div>
          </div>
        </div>

        <div className="wrap article-wrap prose">
          <p className="lead">
            Trying to figure out{" "}
            <strong>who attended a Zoom meeting</strong> after the fact? Zoom
            keeps the record for you — but only if you&apos;re on the right plan,
            in the right role, and you check before the data ages out. Here&apos;s
            exactly where to look, who can see it, and what to do when the
            built-in reports aren&apos;t available to you.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#quick">Quick check — the Participants panel</a>
              </li>
              <li>
                <a href="#usage">The Usage report (after the meeting)</a>
              </li>
              <li>
                <a href="#registration">The Registration report</a>
              </li>
              <li>
                <a href="#who">Who can access these reports</a>
              </li>
              <li>
                <a href="#limits">Plan limits &amp; retention</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="quick">Quick check — the in-meeting Participants panel</h2>
          <p>
            If the meeting is still running, the fastest way to see who&apos;s
            there is the <strong>Participants</strong> panel. Click{" "}
            <em>Participants</em> in the meeting toolbar and Zoom lists everyone
            currently in the call. As host you can also see hands raised, muted
            states, and who joined by phone.
          </p>
          <p>
            This is a live snapshot, not a permanent record — it doesn&apos;t
            capture people who already left, and it disappears when the meeting
            ends. For a roll you can keep, you&apos;ll want one of the reports
            below.
          </p>

          <h2 id="usage">The Usage report — who attended, with join &amp; leave times</h2>
          <p>
            After a meeting ends, Zoom&apos;s <strong>Usage report</strong> is
            the canonical answer to who attended. From the Zoom web portal:
          </p>
          <ol>
            <li>
              Sign in at zoom.us and go to{" "}
              <strong>Reports &rarr; Usage</strong> in the left-hand menu.
            </li>
            <li>
              Set the date range that covers your meeting, then click{" "}
              <strong>Search</strong>.
            </li>
            <li>
              Find the meeting in the list and click the number in the{" "}
              <strong>Participants</strong> column.
            </li>
            <li>
              You&apos;ll see each attendee&apos;s name, email (when available),
              join time, leave time, and total duration. Use{" "}
              <strong>Export</strong> to download a CSV.
            </li>
          </ol>
          <blockquote>
            The Usage report is the closest thing Zoom has to an attendance
            sheet — names plus join/leave times in one exportable table.
          </blockquote>
          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              If someone dropped and rejoined, they may appear as multiple rows.
              Tick &ldquo;Show unique users&rdquo; when it&apos;s offered to
              collapse those into one attendee per person.
            </p>
          </div>

          <h2 id="registration">The Registration report — who signed up</h2>
          <p>
            If you required registration for a meeting or webinar, the{" "}
            <strong>Registration report</strong> tells you who signed up — which
            is a different question from who actually showed up. Open{" "}
            <strong>Reports &rarr; Meeting</strong> (or{" "}
            <strong>Reports &rarr; Webinar</strong>), pick your meeting, and
            choose the <strong>Registration</strong> report type. It lists every
            registrant and the details they entered on your form.
          </p>
          <p>
            The trick is to run the Registration report alongside the Usage
            report: registrants minus attendees tells you who reserved a spot
            but never joined. That gap is gold for follow-ups and no-show
            reminders.
          </p>

          <h2 id="who">Who can access these reports</h2>
          <p>
            Reporting in Zoom is gated by both <strong>role</strong> and{" "}
            <strong>plan</strong>:
          </p>
          <ul>
            <li>
              <strong>Account owners and admins</strong> can pull reports across
              the whole account.
            </li>
            <li>
              <strong>Licensed hosts</strong> can usually see reports for their
              own meetings — but only if an admin has granted them reporting
              access under their user role.
            </li>
            <li>
              <strong>Basic (free) users</strong> typically can&apos;t reach the
              Usage report at all.
            </li>
          </ul>
          <p>
            If the Reports menu is missing or empty when you expect data, it&apos;s
            almost always a role permission your admin needs to switch on — not
            a bug.
          </p>

          <h2 id="limits">Plan limits and retention</h2>
          <p>
            Two things commonly trip people up. First, <strong>plan</strong>:
            detailed Usage reporting is a paid-plan feature, so a free Basic
            account often won&apos;t have it. Second, <strong>retention</strong>:
            Zoom keeps report data for a limited window, so if you go looking for
            a meeting from months ago it may already be gone. The fix is simple —
            export the CSV soon after each meeting rather than relying on Zoom to
            hold it indefinitely.
          </p>

          <h2 id="meet">What about Google Meet?</h2>
          <p>
            Zoom&apos;s reports are solid once you&apos;re on the right plan, but
            Google Meet works very differently — its built-in attendance report
            is limited to certain paid editions and offers no late flags or
            cross-meeting history. If your meetings live on Meet,{" "}
            <a href="/">Trackr</a> is the easiest fix: a free extension that
            checks people off automatically, flags late arrivals, and exports to
            CSV, Sheets, or PDF — on any account, free or paid. See our{" "}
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
