// TL;DR summary box near the top of a post. Gives readers a scannable
// overview and gives answer engines a clean, pre-packaged extract.

export default function KeyTakeaways({
  items,
  title = "Key takeaways",
}: {
  items: React.ReactNode[];
  title?: string;
}) {
  return (
    <div className="takeaways">
      <h3>{title}</h3>
      <ul>
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
