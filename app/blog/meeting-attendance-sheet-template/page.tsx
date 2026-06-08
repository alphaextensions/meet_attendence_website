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
  (p) => p.path === "/blog/meeting-attendance-sheet-template"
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
    q: "What columns should a meeting attendance sheet have?",
    a: "Seven columns cover almost every use case: Date, Name, Email, Status (Present/Late/Absent), Join time, Leave time, and Notes. Date, Name, and Status are the bare minimum; the join and leave times let you flag late arrivals and early leavers, and the Notes column is handy for excused absences or anything you want to remember later.",
  },
  {
    q: "How do I add a Present/Late/Absent dropdown in Google Sheets?",
    a: "Select the Status column, open Data → Data validation, add a rule of type “Dropdown,” and enter the three options: Present, Late, Absent. Each cell in that column will then show a clickable dropdown so you can never mistype a status. In Excel it is Data → Data Validation → Allow: List, with the same three values separated by commas.",
  },
  {
    q: "What formula calculates the attendance rate?",
    a: "Use =COUNTIF(C2:C100,\"Present\")/COUNTA(C2:C100), where C2:C100 is your Status column. COUNTIF counts the cells marked Present, COUNTA counts every row that has a status, and dividing the two gives the rate. Format the result cell as a percentage. Add a second COUNTIF for “Late” if you want to credit partial attendance.",
  },
  {
    q: "Is there a way to fill the attendance sheet automatically?",
    a: "Yes. For online meetings a free extension like Trackr watches the Google Meet participant list and fills the same columns for you — name, join time, leave time, and a Present/Late/Absent status — then exports straight to CSV or Google Sheets. That removes the typing entirely and captures late arrivals you would otherwise miss.",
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
            { name: "Attendance sheet template", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: "Attendance sheet template" },
        ]}
      />

      <article className="article">
        <div className="wrap">
          <div className="subhero" style={{ padding: "12px 0 0" }}>
            <span className="eyebrow">free template</span>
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
            Whether it&apos;s a weekly class, a standup, or a support group, a
            tidy <strong>meeting attendance sheet</strong> turns &ldquo;I think
            everyone was there&rdquo; into a record you can actually trust. Below
            is a free template you can rebuild in Google Sheets or Excel in about
            two minutes &mdash; columns, a Present/Late/Absent dropdown, and an
            attendance-rate formula included &mdash; plus a faster way to fill it
            in when your meetings are online.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#template">The template (copy these columns)</a>
              </li>
              <li>
                <a href="#sheets">Build it in Google Sheets</a>
              </li>
              <li>
                <a href="#excel">Build it in Excel</a>
              </li>
              <li>
                <a href="#rate">Add an attendance-rate formula</a>
              </li>
              <li>
                <a href="#automate">Skip the typing: auto-fill it</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="template">The template (copy these columns)</h2>
          <p>
            A good <strong>meeting attendance sheet</strong> stays small. These
            seven columns handle classes, cohorts, standups, and group sessions
            without getting in your way. Here&apos;s the layout with two example
            rows so you can see it filled in:
          </p>
          <table className="compare">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Join time</th>
                <th>Leave time</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2026-06-08</td>
                <td>
                  <b>Ana Ruiz</b>
                </td>
                <td>ana@example.com</td>
                <td className="yes">Present</td>
                <td>09:00</td>
                <td>10:02</td>
                <td>&mdash;</td>
              </tr>
              <tr>
                <td>2026-06-08</td>
                <td>
                  <b>Marcus Lee</b>
                </td>
                <td>marcus@example.com</td>
                <td className="no">Late</td>
                <td>09:14</td>
                <td>10:00</td>
                <td>Joined 14 min in</td>
              </tr>
            </tbody>
          </table>
          <p>
            <strong>Date</strong>, <strong>Name</strong>, and{" "}
            <strong>Status</strong> are the must-haves. Email gives you a unique
            key when two people share a name; Join time and Leave time let you
            tell a latecomer from someone who stayed the whole hour; and Notes is
            where excused absences and one-off reminders live.
          </p>

          <h2 id="sheets">Build it in Google Sheets</h2>
          <p>Recreate the template in a fresh Google Sheet:</p>
          <ol>
            <li>
              In row 1, type the headers across columns A&ndash;G:{" "}
              <strong>Date</strong>, <strong>Name</strong>,{" "}
              <strong>Email</strong>, <strong>Status</strong>,{" "}
              <strong>Join time</strong>, <strong>Leave time</strong>,{" "}
              <strong>Notes</strong>.
            </li>
            <li>
              Select row 1, then <strong>View → Freeze → 1 row</strong> so the
              headers stay put while you scroll.
            </li>
            <li>
              Click the column-D letter to select the whole Status column, open{" "}
              <strong>Data → Data validation</strong>, choose{" "}
              <strong>Add rule</strong>, set the criteria to{" "}
              <strong>Dropdown</strong>, and enter three options:{" "}
              <em>Present</em>, <em>Late</em>, <em>Absent</em>. Now every Status
              cell is a clean dropdown you can&apos;t mistype.
            </li>
            <li>
              Optional: with the same range selected, use{" "}
              <strong>Format → Conditional formatting</strong> to colour{" "}
              <em>Present</em> green and <em>Absent</em> red at a glance.
            </li>
          </ol>
          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              Want to reuse it every week? Duplicate the tab
              (right-click the sheet name → <strong>Duplicate</strong>) instead
              of clearing rows, so each meeting keeps its own dated record.
            </p>
          </div>

          <h2 id="excel">Build it in Excel</h2>
          <p>The same sheet in Excel takes a couple of extra clicks:</p>
          <ol>
            <li>
              Enter the same seven headers in row 1, then select the range and
              press <strong>Ctrl/Cmd + T</strong> to turn it into a proper Table
              (this keeps formatting and formulas tidy as rows grow).
            </li>
            <li>
              Select the Status column, go to{" "}
              <strong>Data → Data Validation</strong>, set{" "}
              <strong>Allow</strong> to <strong>List</strong>, and in the Source
              box type <em>Present,Late,Absent</em> (commas, no spaces). That
              gives you the same dropdown.
            </li>
            <li>
              Format the Join time and Leave time columns as{" "}
              <strong>Time</strong> so entries sort and subtract correctly.
            </li>
          </ol>
          <p>
            If you ever need to move data between the two, just{" "}
            <strong>File → Download → CSV</strong> from Sheets, or{" "}
            <strong>Save As → CSV</strong> from Excel &mdash; both open cleanly in
            the other.
          </p>

          <h2 id="rate">Add an attendance-rate formula</h2>
          <p>
            One formula turns the sheet from a log into a report. In an empty
            cell, paste:
          </p>
          <blockquote>=COUNTIF(D2:D100,&quot;Present&quot;)/COUNTA(D2:D100)</blockquote>
          <p>
            Replace <em>D2:D100</em> with your actual Status range.{" "}
            <strong>COUNTIF</strong> tallies the rows marked Present,{" "}
            <strong>COUNTA</strong> counts every row that has any status, and
            dividing the two gives your rate. Format the result cell as a
            percentage and you&apos;re done. To give partial credit for late
            arrivals, add them in:
          </p>
          <blockquote>
            =(COUNTIF(D2:D100,&quot;Present&quot;)+COUNTIF(D2:D100,&quot;Late&quot;))/COUNTA(D2:D100)
          </blockquote>
          <p>
            For the bigger picture &mdash; comparing methods across Google Meet,
            Zoom, and Teams &mdash; see our roundup of the{" "}
            <a href="/blog/best-ways-to-track-online-meeting-attendance-2026">
              best ways to track online meeting attendance in 2026
            </a>
            .
          </p>

          <h2 id="automate">Skip the typing: auto-fill the sheet</h2>
          <p>
            The template is great. Filling it by hand, every meeting, is not. For
            in-person meetings a paper sheet is fine, but for online calls you
            end up alt-tabbing to a spreadsheet, squinting at the participant
            list, and still missing whoever slipped in at minute fourteen.
          </p>
          <div className="tip leaf">
            <span className="tip-ic">+</span>
            <p>
              The fix for online meetings: let an extension fill the same columns
              for you. See our full walkthrough on{" "}
              <a href="/blog/how-to-track-attendance-in-google-meet">
                how to track attendance in Google Meet
              </a>
              .
            </p>
          </div>
          <p>
            <a href="/">Trackr</a> is a free Chrome extension that watches your
            Google Meet participant list and records the exact columns above
            &mdash; name, join time, leave time, and a Present/Late/Absent status
            it sets automatically based on when each person joined. When the call
            ends you rename the meeting, fix any nicknames, and export to CSV or
            Google Sheets in one click. No formulas to copy, no late arrivals
            missed, and it works on free and paid Google accounts alike. If you
            run a classroom, the{" "}
            <a href="/google-meet-attendance-for-teachers">
              Google Meet attendance tracker for teachers
            </a>{" "}
            walks through the same flow with rosters and weekly reports.
          </p>

          <CtaBand
            title={
              <>
                Let the sheet <em>fill itself.</em>
              </>
            }
            sub="Install Trackr and your next Google Meet auto-populates the same columns — name, times, status — ready to export. Free, local-only, no sign-up."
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
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "Guide",
              },
              {
                href: "/blog/best-ways-to-track-online-meeting-attendance-2026",
                title: "The best ways to track online meeting attendance in 2026",
                note: "Roundup",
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
