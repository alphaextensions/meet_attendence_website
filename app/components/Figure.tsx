// Accessible figure wrapper for blog diagrams. The inner card carries
// role="img" + aria-label so screen readers and crawlers get a text
// description of the visual, and the figcaption gives sighted readers context.

export default function Figure({
  children,
  caption,
  ariaLabel,
  accent,
}: {
  children: React.ReactNode;
  caption?: React.ReactNode;
  ariaLabel: string;
  accent?: "marker" | "sky" | "leaf" | "rose" | "lemon";
}) {
  return (
    <figure className="fig" data-accent={accent}>
      <div className="fig-body" role="img" aria-label={ariaLabel}>
        {children}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
