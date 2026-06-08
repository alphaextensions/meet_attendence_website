// On-brand, code-drawn blog figures (warm-paper aesthetic, no image files).
// All are server components and themed with the CSS variables in globals.css.

import Figure from "./Figure";

type Accent = "marker" | "sky" | "leaf" | "rose" | "lemon";

/* Decorative banner figure for the top of a post. */
export function PostHero({
  tag,
  title,
  rows,
  accent,
  ariaLabel,
}: {
  tag: string;
  title: React.ReactNode;
  rows: { name: string; state: "ok" | "late" | "no" }[];
  accent?: Accent;
  ariaLabel: string;
}) {
  return (
    <figure className="fig" style={{ marginTop: 4 }}>
      <div className="posthero" data-accent={accent} role="img" aria-label={ariaLabel}>
        <div>
          <span className="ph-tag">{tag}</span>
          <p className="ph-title">{title}</p>
        </div>
        <div className="ph-rows" aria-hidden="true">
          {rows.map((r, i) => (
            <div className="r" key={i}>
              <span className={`b ${r.state}`} />
              <span>{r.name}</span>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

/* Numbered left-to-right process diagram (how to get a report, how Trackr works). */
export function StepFlow({
  steps,
  caption,
  accent,
  ariaLabel,
}: {
  steps: { title: string; desc: string }[];
  caption?: React.ReactNode;
  accent?: Accent;
  ariaLabel: string;
}) {
  return (
    <Figure caption={caption} accent={accent} ariaLabel={ariaLabel}>
      <div className="flow">
        {steps.map((s, i) => (
          <div className="node" key={i}>
            <div className="num">{i + 1}</div>
            <div className="nt">{s.title}</div>
            <p className="nd">{s.desc}</p>
          </div>
        ))}
      </div>
    </Figure>
  );
}

/* A mock report panel beside a numbered legend — "anatomy of the report".
   rows and legend should be the same length so the numbers line up. */
export function AnnotatedPanel({
  title,
  badge,
  rows,
  legend,
  caption,
  accent,
  ariaLabel,
}: {
  title: string;
  badge?: string;
  rows: { name: string; meta?: string }[];
  legend: { title: string; desc: string }[];
  caption?: React.ReactNode;
  accent?: Accent;
  ariaLabel: string;
}) {
  return (
    <Figure caption={caption} accent={accent} ariaLabel={ariaLabel}>
      <div className="annot">
        <div className="panel">
          <div className="ptitle">
            <span>{title}</span>
            {badge && <span>{badge}</span>}
          </div>
          {rows.map((r, i) => (
            <div className="prow" key={i}>
              <span className="chip">{i + 1}</span>
              <span>{r.name}</span>
              {r.meta && <span className="pmeta">{r.meta}</span>}
            </div>
          ))}
        </div>
        <ol className="legend">
          {legend.map((l, i) => (
            <li key={i}>
              <span className="ln">{i + 1}</span>
              <div>
                <b>{l.title}</b>
                <span>{l.desc}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  );
}
