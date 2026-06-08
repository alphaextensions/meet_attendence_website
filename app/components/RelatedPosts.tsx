import Link from "next/link";

export default function RelatedPosts({
  heading = "Keep reading",
  items,
}: {
  heading?: string;
  items: { href: string; title: string; note?: string }[];
}) {
  if (!items.length) return null;
  return (
    <aside className="related">
      <h4>{heading}</h4>
      <div className="related-list">
        {items.map((it) => (
          <Link key={it.href} href={it.href}>
            <b>{it.title}</b>
            {it.note && <span>{it.note}</span>}
          </Link>
        ))}
      </div>
    </aside>
  );
}
