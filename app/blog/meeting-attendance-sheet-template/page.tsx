import type { Metadata } from "next";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import CtaBand from "../../components/CtaBand";
import RelatedPosts from "../../components/RelatedPosts";
import JsonLd from "../../components/JsonLd";
import QuickAnswer from "../../components/QuickAnswer";
import KeyTakeaways from "../../components/KeyTakeaways";
import { PostHero, StepFlow } from "../../components/Figures";
import { CHROME_URL, LAST_UPDATED } from "../../lib/site";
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
    a: "Select the Status cells, open Data → Data validation, click “+ Add rule,” set the criteria to “Dropdown,” and enter Present, Late, Absent. Optionally set “Reject input” so only those values are allowed, then click Done. In Excel it is Data → Data Validation → Allow: List, with Source set to Present,Late,Absent.",
  },
  {
    q: "What formula calculates the attendance rate?",
    a: "Use =COUNTIF(D2:D100,\"Present\")/(COUNTIF(D2:D100,\"Present\")+COUNTIF(D2:D100,\"Late\")+COUNTIF(D2:D100,\"Absent\")), where D2:D100 is your Status column (header excluded). This explicit denominator is more robust than COUNTA, which can inflate the count by including the header or formula-blanks. Format the result cell as a percentage.",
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
            dateModified: LAST_UPDATED,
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
              <span>Updated June 8, 2026</span>
              <span className="dot" />
              <span>{meta.readMins} min read</span>
              <span className="dot" />
              <span>By the Trackr team</span>
            </div>
          </div>
        </div>

        <div className="wrap article-wrap prose">
          <p className="lead">
            Whether it&apos;s a weekly class, a standup, or a support group, a
            tidy <strong>meeting attendance sheet</strong> turns &ldquo;I think
            everyone was there&rdquo; into a record you can actually trust. Below
            is a free template you can rebuild in Google Sheets or Excel in about
            two minutes &mdash; the right columns, a Present/Late/Absent dropdown,
            and a corrected attendance-rate formula &mdash; plus a faster way to
            fill it in when your meetings are online.
          </p>

          <QuickAnswer>
            <p>
              A meeting attendance sheet should have seven columns: Date, Name,
              Email, Status (Present/Late/Absent), Join time, Leave time, and
              Notes. To make one, type those headers in row&nbsp;1 of Google
              Sheets or Excel, add a dropdown on the Status column with data
              validation, then total attendance with a COUNTIF formula.
            </p>
          </QuickAnswer>

          <PostHero
            tag="Free template"
            title={
              <>
                Date &middot; Name &middot; Email &middot; Status &middot; Join
                &middot; Leave &middot; Notes
              </>
            }
            rows={[
              { name: "Ana Ruiz — Present", state: "ok" },
              { name: "Marcus Lee — Late", state: "late" },
              { name: "Priya Nair — Absent", state: "no" },
            ]}
            accent="lemon"
            ariaLabel="Preview of a meeting attendance sheet with three rows: Ana Ruiz present, Marcus Lee late, and Priya Nair absent."
          />

          <KeyTakeaways
            items={[
              <>
                Use seven columns: <strong>Date, Name, Email, Status, Join
                time, Leave time, Notes</strong>. Date, Name, and Status are the
                bare minimum.
              </>,
              <>
                Add a <strong>Present/Late/Absent dropdown</strong> with Data
                validation (Sheets) or Data Validation &rarr; List (Excel) so a
                status can never be mistyped.
              </>,
              <>
                For the attendance rate, prefer the explicit{" "}
                <strong>COUNTIF-over-COUNTIF</strong> formula &mdash; it&apos;s
                more robust than dividing by COUNTA, which can over-count.
              </>,
              <>
                For online calls, <a href="/">Trackr</a> auto-fills the same
                columns from a Google Meet and exports to CSV or Sheets.
              </>,
            ]}
          />

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#template">What columns should a meeting attendance sheet have?</a>
              </li>
              <li>
                <a href="#sheets">How do I make one in Google Sheets?</a>
              </li>
              <li>
                <a href="#excel">How do I make one in Excel?</a>
              </li>
              <li>
                <a href="#rate">How do I calculate the attendance rate?</a>
              </li>
              <li>
                <a href="#automate">Skip the typing: auto-fill it</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="template">What columns should a meeting attendance sheet have?</h2>
          <p>
            A meeting attendance sheet should have seven columns:{" "}
            <strong>Date</strong>, <strong>Name</strong>,{" "}
            <strong>Email</strong>, <strong>Status</strong> (Present/Late/Absent),{" "}
            <strong>Join time</strong>, <strong>Leave time</strong>, and{" "}
            <strong>Notes</strong>. That set stays small enough to fill quickly
            yet handles classes, cohorts, standups, and group sessions. Here&apos;s
            the layout with two example rows so you can see it filled in:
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

          <h2 id="sheets">How do I make one in Google Sheets?</h2>
          <p>
            To make a meeting attendance sheet in Google Sheets, type the seven
            headers in row&nbsp;1, freeze that row, then add a dropdown to the
            Status column with Data validation. Step by step:
          </p>

          <StepFlow
            steps={[
              {
                title: "Add the headers",
                desc: "Type Date, Name, Email, Status, Join time, Leave time, Notes across A1–G1.",
              },
              {
                title: "Add the Status dropdown",
                desc: "Select the Status cells, then Data → Data validation → + Add rule.",
              },
              {
                title: "Lock the choices",
                desc: "Criteria: Dropdown → enter Present, Late, Absent → set Reject input → Done.",
              },
            ]}
            caption="Build a Google Sheets attendance sheet in three steps."
            accent="lemon"
            ariaLabel="Three-step flow: add the seven headers, add a data-validation dropdown on the Status column, then enter Present, Late and Absent as the only allowed values."
          />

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
              Select the <strong>Status</strong> cells, open{" "}
              <strong>Data → Data validation</strong>, click{" "}
              <strong>+ Add rule</strong>, set the criteria to{" "}
              <strong>Dropdown</strong>, and enter the three options:{" "}
              <em>Present</em>, <em>Late</em>, <em>Absent</em>. Optionally set{" "}
              <strong>Reject input</strong> so only those values are allowed,
              then click <strong>Done</strong>. Every Status cell is now a clean
              dropdown you can&apos;t mistype.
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

          <h2 id="excel">How do I make one in Excel?</h2>
          <p>
            To make a meeting attendance sheet in Excel, enter the same seven
            headers, then add the Status dropdown through{" "}
            <strong>Data → Data Validation → List</strong>. The clicks differ
            slightly from Sheets:
          </p>
          <ol>
            <li>
              Enter the same seven headers in row 1, then select the range and
              press <strong>Ctrl/Cmd + T</strong> to turn it into a proper Table
              (this keeps formatting and formulas tidy as rows grow).
            </li>
            <li>
              Select the <strong>Status</strong> cells, open the{" "}
              <strong>Data</strong> tab &rarr; <strong>Data Validation</strong>{" "}
              &rarr; <strong>Settings</strong>, set <strong>Allow</strong> to{" "}
              <strong>List</strong>, and in the <strong>Source</strong> box type{" "}
              <code>Present,Late,Absent</code> (comma-separated). Keep{" "}
              <strong>In-cell dropdown</strong> checked, then click{" "}
              <strong>OK</strong>. That gives you the same dropdown.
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

          <h2 id="rate">How do I calculate the attendance rate?</h2>
          <p>
            To calculate the attendance rate, divide the number of{" "}
            <em>Present</em> rows by the total number of statuses with COUNTIF.
            The same formula works in both Google Sheets and Excel; just format
            the result cell as a percentage. Use the explicit version below:
          </p>
          <blockquote>
            =COUNTIF(D2:D100,&quot;Present&quot;)/(COUNTIF(D2:D100,&quot;Present&quot;)+COUNTIF(D2:D100,&quot;Late&quot;)+COUNTIF(D2:D100,&quot;Absent&quot;))
          </blockquote>
          <p>
            Replace <em>D2:D100</em> with your actual Status range, and exclude
            the header row (start at <em>D2</em>). COUNTIF is case-insensitive,
            so <em>present</em> and <em>Present</em> both count. If a late
            arrival should count as attended, add <em>Late</em> to the numerator
            too:
          </p>
          <blockquote>
            =(COUNTIF(D2:D100,&quot;Present&quot;)+COUNTIF(D2:D100,&quot;Late&quot;))/(COUNTIF(D2:D100,&quot;Present&quot;)+COUNTIF(D2:D100,&quot;Late&quot;)+COUNTIF(D2:D100,&quot;Absent&quot;))
          </blockquote>
          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              You&apos;ll often see{" "}
              <code>=COUNTIF(D2:D100,&quot;Present&quot;)/COUNTA(D2:D100)</code>{" "}
              instead. It&apos;s valid but <strong>fragile</strong>: COUNTA
              counts a stray header cell or any formula-blank (a cell that looks
              empty but holds <code>&quot;&quot;</code>), which inflates the
              denominator, and it ignores how <em>Late</em> should be treated.
              The explicit COUNTIF-over-COUNTIF version above only counts the
              three real statuses, so the trade-off is a slightly longer formula
              for a number you can trust.
            </p>
          </div>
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
          <p>
            These answers are marked up as FAQ structured data. Google retired
            FAQ rich results for most sites in 2025, so don&apos;t expect the
            expandable snippet in search &mdash; we keep the markup because AI
            answer engines still read it to extract clean, direct answers.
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
