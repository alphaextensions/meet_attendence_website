import type { Metadata } from "next";
import Link from "next/link";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import CtaBand from "../components/CtaBand";
import JsonLd from "../components/JsonLd";
import { allPosts } from "../lib/content";
import { breadcrumbSchema } from "../lib/schema";

export const metadata: Metadata = {
  title: "The Trackr Blog — Attendance, Meetings & Rosters",
  description:
    "Guides on tracking attendance in Google Meet, Zoom, and Teams — plus free templates and tips for everyone who keeps a roster.",
  alternates: { canonical: "/blog" },
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export default function BlogIndex() {
  return (
    <>
      <JsonLd
        schemas={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />
      <Nav />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />

      <header className="subhero">
        <div className="wrap">
          <span className="eyebrow">things worth knowing</span>
          <h1>
            The Trackr <em>blog.</em>
          </h1>
          <p className="lede">
            Plain-spoken guides on tracking who showed up — in Google Meet,
            Zoom, and Teams — written for the people who actually keep the
            roster.
          </p>
        </div>
      </header>

      <section style={{ paddingTop: 32 }}>
        <div className="wrap">
          <div className="blog-grid">
            {allPosts.map((p) => (
              <Link
                key={p.path}
                href={p.path}
                className="blog-card"
                data-accent={p.accent}
              >
                <span className="tag">{p.keyword}</span>
                <h3>{p.heading}</h3>
                <p>{p.excerpt}</p>
                <div className="card-foot">
                  <span>
                    {fmt(p.date)} · {p.readMins} min read
                  </span>
                  <span className="go">Read →</span>
                </div>
              </Link>
            ))}
          </div>

          <CtaBand />
        </div>
      </section>

      <Footer />
    </>
  );
}
