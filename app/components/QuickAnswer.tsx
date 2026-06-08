// Answer-first box for AEO: a direct ~40–55 word answer to the page's main
// question, placed right under the H1 so answer engines and featured snippets
// can lift it cleanly.

export default function QuickAnswer({
  children,
  label = "Quick answer",
}: {
  children: React.ReactNode;
  label?: string;
}) {
  return (
    <div className="quick-answer">
      <div className="qa-label">{label}</div>
      {children}
    </div>
  );
}
