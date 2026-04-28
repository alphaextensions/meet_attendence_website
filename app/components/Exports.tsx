export default function Exports() {
  const cards = [
    { ic: "csv", nm: "Spreadsheet", sub: "for the gradebook", r: "-2deg" },
    { ic: "pdf", nm: "PDF report", sub: "for the principal", r: "1.5deg" },
    { ic: "xls", nm: "Excel", sub: "if HR insists", r: "-1deg" },
    { ic: "↗", nm: "Google Sheets", sub: "one-click open", r: "2deg" },
    { ic: "@", nm: "Email", sub: "straight to inbox", r: "-1.5deg" },
  ];

  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">five formats, zero paywall</div>
          <h2>
            Send the report wherever <em>your day already lives.</em>
          </h2>
          <p>
            Gradebook? Slack? Parent email? Insurance billing? It&apos;s all
            the same one click.
          </p>
        </div>
        <div className="export-row">
          {cards.map((c) => (
            <div
              key={c.nm}
              className="exp"
              style={{ ["--r" as string]: c.r } as React.CSSProperties}
            >
              <div className="ic">{c.ic}</div>
              <div className="nm">{c.nm}</div>
              <div className="sub">{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
