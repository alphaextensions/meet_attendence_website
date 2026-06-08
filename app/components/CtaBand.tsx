import { CHROME_URL } from "../lib/site";

export default function CtaBand({
  title = "Let attendance take itself.",
  sub = "Install the free Trackr extension and your next Google Meet is tracked automatically — joins, leaves, late arrivals, all exportable.",
  cta = "Add to Chrome — free →",
}: {
  title?: React.ReactNode;
  sub?: string;
  cta?: string;
}) {
  return (
    <div className="cta-band">
      <div>
        <h3>{title}</h3>
        <p>{sub}</p>
      </div>
      <a
        className="btn btn-marker"
        href={CHROME_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        {cta}
      </a>
    </div>
  );
}
