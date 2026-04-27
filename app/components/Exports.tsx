"use client";

import { useState } from "react";

type Fmt = "csv" | "pdf" | "xls" | "sheets" | "email";

const cards: { fmt: Fmt; type: string; name: string }[] = [
  { fmt: "csv", type: ".csv", name: "CSV" },
  { fmt: "pdf", type: ".pdf", name: "PDF report" },
  { fmt: "xls", type: ".xls", name: "Excel" },
  { fmt: "sheets", type: "cloud", name: "Google Sheets" },
  { fmt: "email", type: "inline", name: "Email" },
];

function CsvPreview() {
  return (
    <div className="csv-raw">
      {`participant,join,leave,duration,rate,late,rejoins
Amara Okonkwo,09:00:00,09:24:00,00:24:00,100%,false,0
Dev Kapoor,09:00:12,09:24:00,00:23:48,99%,false,0
Priya Sharma,09:04:23,09:24:00,00:19:37,82%,true,0
Marcus Tan,09:00:04,09:24:00,00:20:36,86%,false,1
Hana Rahman,09:00:21,09:14:02,00:13:41,57%,false,0
Lev Wagner,09:01:02,09:07:16,00:06:14,26%,false,0
— bots filtered —,Fireflies.ai,Otter.ai,Read.ai,—,—,—`}
    </div>
  );
}

function PdfPreview() {
  return (
    <div className="pdf-doc">
      <h4>Monday Standup — Attendance</h4>
      <div className="sub">APR 22 2026 · 09:00 – 09:24 · HOST: AMARA O.</div>
      <div style={{ marginBottom: 22 }}>
        <span className="stat">
          PRESENT <b>6</b>
        </span>
        <span className="stat">
          ABSENT <b>1</b>
        </span>
        <span className="stat">
          LATE <b>1</b>
        </span>
        <span className="stat">
          AVG. RATE <b>75%</b>
        </span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Join</th>
            <th>Leave</th>
            <th>Duration</th>
            <th>Rate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Amara Okonkwo</td>
            <td>09:00:00</td>
            <td>09:24:00</td>
            <td>24:00</td>
            <td style={{ color: "var(--accent-ink)" }}>100%</td>
          </tr>
          <tr>
            <td>Dev Kapoor</td>
            <td>09:00:12</td>
            <td>09:24:00</td>
            <td>23:48</td>
            <td style={{ color: "var(--accent-ink)" }}>99%</td>
          </tr>
          <tr>
            <td>
              Priya Sharma{" "}
              <span className="chip late" style={{ marginLeft: 6 }}>
                late 4m
              </span>
            </td>
            <td>09:04:23</td>
            <td>09:24:00</td>
            <td>19:37</td>
            <td style={{ color: "var(--accent-ink)" }}>82%</td>
          </tr>
          <tr>
            <td>Marcus Tan</td>
            <td>09:00:04</td>
            <td>09:24:00</td>
            <td>20:36</td>
            <td style={{ color: "var(--accent-ink)" }}>86%</td>
          </tr>
          <tr>
            <td>Hana Rahman</td>
            <td>09:00:21</td>
            <td>09:14:02</td>
            <td>13:41</td>
            <td style={{ color: "var(--warn-ink)" }}>57%</td>
          </tr>
          <tr>
            <td>Lev Wagner</td>
            <td>09:01:02</td>
            <td>09:07:16</td>
            <td>06:14</td>
            <td style={{ color: "var(--danger)" }}>26%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function XlsPreview() {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Email</th>
          <th>Join</th>
          <th>Leave</th>
          <th>Duration</th>
          <th>Rate</th>
          <th>Late</th>
          <th>Rejoins</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="num">1</td>
          <td>Amara Okonkwo</td>
          <td>amara@acme.co</td>
          <td>09:00:00</td>
          <td>09:24:00</td>
          <td className="num">00:24:00</td>
          <td className="num">100%</td>
          <td>—</td>
          <td className="num">0</td>
        </tr>
        <tr>
          <td className="num">2</td>
          <td>Dev Kapoor</td>
          <td>dev@acme.co</td>
          <td>09:00:12</td>
          <td>09:24:00</td>
          <td className="num">00:23:48</td>
          <td className="num">99%</td>
          <td>—</td>
          <td className="num">0</td>
        </tr>
        <tr>
          <td className="num">3</td>
          <td>Priya Sharma</td>
          <td>priya@acme.co</td>
          <td>09:04:23</td>
          <td>09:24:00</td>
          <td className="num">00:19:37</td>
          <td className="num">82%</td>
          <td style={{ color: "var(--warn-ink)" }}>4m</td>
          <td className="num">0</td>
        </tr>
        <tr>
          <td className="num">4</td>
          <td>Marcus Tan</td>
          <td>marcus@acme.co</td>
          <td>09:00:04</td>
          <td>09:24:00</td>
          <td className="num">00:20:36</td>
          <td className="num">86%</td>
          <td>—</td>
          <td className="num">1</td>
        </tr>
        <tr>
          <td className="num">5</td>
          <td>Hana Rahman</td>
          <td>hana@acme.co</td>
          <td>09:00:21</td>
          <td>09:14:02</td>
          <td className="num">00:13:41</td>
          <td className="num">57%</td>
          <td>—</td>
          <td className="num">0</td>
        </tr>
        <tr>
          <td className="num">6</td>
          <td>Lev Wagner</td>
          <td>lev@acme.co</td>
          <td>09:01:02</td>
          <td>09:07:16</td>
          <td className="num">00:06:14</td>
          <td className="num">26%</td>
          <td>—</td>
          <td className="num">0</td>
        </tr>
      </tbody>
    </table>
  );
}

function SheetsPreview() {
  return (
    <>
      <div
        style={{
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: 11,
          color: "var(--ink-3)",
          marginBottom: 14,
        }}
      >
        → opened new tab · Sheet &quot;Trackr — Monday Standup — 2026-04-22&quot;
      </div>
      <table>
        <thead>
          <tr>
            <th>A</th>
            <th>B</th>
            <th>C</th>
            <th>D</th>
            <th>E</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ color: "var(--ink-3)" }}>1</td>
            <td>Name</td>
            <td>Join</td>
            <td>Duration</td>
            <td>Rate</td>
          </tr>
          <tr>
            <td style={{ color: "var(--ink-3)" }}>2</td>
            <td>Amara Okonkwo</td>
            <td>09:00:00</td>
            <td className="num">24:00</td>
            <td className="num">100%</td>
          </tr>
          <tr>
            <td style={{ color: "var(--ink-3)" }}>3</td>
            <td>Dev Kapoor</td>
            <td>09:00:12</td>
            <td className="num">23:48</td>
            <td className="num">99%</td>
          </tr>
          <tr>
            <td style={{ color: "var(--ink-3)" }}>4</td>
            <td>Priya Sharma</td>
            <td>09:04:23</td>
            <td className="num">19:37</td>
            <td className="num">82%</td>
          </tr>
          <tr>
            <td style={{ color: "var(--ink-3)" }}>5</td>
            <td>Marcus Tan</td>
            <td>09:00:04</td>
            <td className="num">20:36</td>
            <td className="num">86%</td>
          </tr>
          <tr>
            <td style={{ color: "var(--ink-3)" }}>6</td>
            <td>Hana Rahman</td>
            <td>09:00:21</td>
            <td className="num">13:41</td>
            <td className="num">57%</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

function EmailPreview() {
  return (
    <div
      style={{
        fontFamily: "var(--font-geist), sans-serif",
        fontSize: 13,
        lineHeight: 1.6,
      }}
    >
      <div
        style={{
          borderBottom: "1px solid var(--line-2)",
          paddingBottom: 12,
          marginBottom: 16,
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: 11,
          color: "var(--ink-3)",
        }}
      >
        TO: team@acme.co
        <br />
        FROM: trackr@localhost
        <br />
        SUBJECT: Attendance — Monday Standup — Apr 22 2026
      </div>
      <p style={{ margin: "0 0 14px" }}>
        <b>Monday Standup</b> · Apr 22, 09:00 – 09:24
      </p>
      <p style={{ margin: "0 0 14px" }}>
        6 of 7 expected attendees present (<b>86%</b>). 1 late arrival (Priya,
        +4m). 1 rejoin (Marcus).
      </p>
      <p style={{ margin: "0 0 6px", fontWeight: 500 }}>Absent</p>
      <p style={{ margin: "0 0 14px", color: "var(--ink-2)" }}>Ravi Patel</p>
      <p style={{ margin: "0 0 6px", fontWeight: 500 }}>Roster</p>
      <ul style={{ margin: 0, paddingLeft: 18, color: "var(--ink-2)" }}>
        <li>Amara Okonkwo — 24:00 (100%)</li>
        <li>Dev Kapoor — 23:48 (99%)</li>
        <li>Priya Sharma — 19:37 (82%) · late 4m</li>
        <li>Marcus Tan — 20:36 (86%) · rejoined ×1</li>
        <li>Hana Rahman — 13:41 (57%)</li>
        <li>Lev Wagner — 06:14 (26%)</li>
      </ul>
      <p
        style={{
          margin: "22px 0 0",
          color: "var(--ink-3)",
          fontSize: 11.5,
        }}
      >
        — sent by Trackr, locally, from your browser
      </p>
    </div>
  );
}

const previews: Record<Fmt, React.ReactNode> = {
  csv: <CsvPreview />,
  pdf: <PdfPreview />,
  xls: <XlsPreview />,
  sheets: <SheetsPreview />,
  email: <EmailPreview />,
};

export default function Exports() {
  const [active, setActive] = useState<Fmt>("csv");

  return (
    <section id="exports" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="kicker">Five export formats · all free</div>
            <h2>Ship the numbers in whichever shape your team reads.</h2>
          </div>
          <p>
            Every export includes late-arrival flags, absentee lists and
            attendance-rate percentages. Click a format to preview — this is
            what actually comes out.
          </p>
        </div>

        <div className="exports" role="tablist">
          {cards.map((c) => (
            <div
              key={c.fmt}
              className="ex-card"
              role="tab"
              aria-selected={active === c.fmt}
              onClick={() => setActive(c.fmt)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setActive(c.fmt);
              }}
              tabIndex={0}
            >
              <div className="ex-type">{c.type}</div>
              <div className="ex-name">{c.name}</div>
            </div>
          ))}
        </div>

        <div className="ex-preview-wrap">{previews[active]}</div>
      </div>
    </section>
  );
}
