import Link from "next/link";

export default function Breadcrumbs({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb">
      <div className="wrap crumbs">
        {items.map((it, i) => (
          <span key={i} style={{ display: "inline-flex", gap: 8 }}>
            {i > 0 && <span className="sep">/</span>}
            {it.href ? <Link href={it.href}>{it.name}</Link> : <span>{it.name}</span>}
          </span>
        ))}
      </div>
    </nav>
  );
}
