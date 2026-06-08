import { homepageFaq } from "../lib/faq";

export default function Faq() {
  return (
    <section id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">questions before you click install</div>
          <h2>
            Reasonable things <em>to wonder about.</em>
          </h2>
        </div>

        <div className="faq">
          {homepageFaq.map((it, idx) => (
            <details key={idx} open={it.open}>
              <summary>
                {it.q}
                <span className="plus">+</span>
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
