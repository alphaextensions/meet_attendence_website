import type { Metadata } from "next";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import CtaBand from "../../components/CtaBand";
import RelatedPosts from "../../components/RelatedPosts";
import JsonLd from "../../components/JsonLd";
import { CHROME_URL } from "../../lib/site";
import { blogPosts } from "../../lib/content";
import {
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "../../lib/schema";
import type { FaqItem } from "../../lib/faq";

const meta = blogPosts.find(
  (p) => p.path === "/blog/proof-of-attendance-online-recovery-group-sessions"
)!;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: {
    type: "article",
    title: meta.title,
    description: meta.description,
    url: meta.path,
  },
};

const faq: FaqItem[] = [
  {
    q: "Will a Trackr log count as an official court card or program proof?",
    a: "It depends entirely on what your program, employer, or court accepts — requirements vary widely from place to place, and this isn't legal advice. Many will accept a dated attendance record signed or confirmed by the facilitator; others insist on a specific paper card or an official letterhead form. Always ask your caseworker, probation officer, or program coordinator what they need before the meeting, and treat a Trackr export as supporting documentation a facilitator can attach to whatever format they require.",
  },
  {
    q: "Does Trackr record what is said in a recovery meeting?",
    a: "No. Trackr never captures audio or video and never reads chat content. It only sees the participant list — the same names anyone already in the call can see — along with join and leave times. Nothing about what was shared in the room is logged, which matters a great deal in a setting built on anonymity and trust.",
  },
  {
    q: "Where is the attendance information stored?",
    a: "Everything stays on the facilitator's own computer. Trackr is local-only: there is no Trackr account, no cloud upload, and no server that ever sees the data. The facilitator decides what to export, who to share it with, and when to delete it — the information never leaves their device unless they choose to send it.",
  },
  {
    q: "How should a facilitator handle members who want to stay anonymous?",
    a: "Sensitively, and with consent. Let the group know at the start that you keep a simple attendance record, the same way an in-person meeting passes a sign-in sheet. A member can ask to be logged by first name and last initial, by a chosen display name, or only when they personally need proof. Because you can edit names and notes in Trackr, you can honor those preferences without keeping more than the person is comfortable with.",
  },
];

export default function Post() {
  return (
    <>
      <JsonLd
        schemas={[
          articleSchema({
            headline: meta.heading,
            description: meta.description,
            path: meta.path,
            datePublished: meta.date,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: "Proof of attendance", path: meta.path },
          ]),
          faqPageSchema(faq),
        ]}
      />
      <Nav />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: "Proof of attendance" },
        ]}
      />

      <article className="article">
        <div className="wrap">
          <div className="subhero" style={{ padding: "12px 0 0" }}>
            <span className="eyebrow">for facilitators &amp; members</span>
            <h1>{meta.heading}</h1>
            <div className="meta-line">
              <span>Updated June 2026</span>
              <span className="dot" />
              <span>{meta.readMins} min read</span>
            </div>
          </div>
        </div>

        <div className="wrap article-wrap prose">
          <p className="lead">
            Showing up is the hard part — and sometimes you also need to show
            that you showed up. For people in recovery, that often means finding{" "}
            <strong>online meetings with proof of attendance</strong> they can
            hand to a court, an employer, or a treatment program. This guide is
            for the facilitators who quietly make that possible, and for members
            who want to understand what a fair, private record looks like. It is
            not legal advice — what counts as valid proof varies, so always
            confirm with your own program first.
          </p>

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#why">Why members need proof at all</a>
              </li>
              <li>
                <a href="#contains">What a credible attendance record contains</a>
              </li>
              <li>
                <a href="#produce">How a facilitator can produce one privately</a>
              </li>
              <li>
                <a href="#privacy">Privacy &amp; anonymity that matter here</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <h2 id="why">Why members need proof at all</h2>
          <p>
            Asking for documentation can feel at odds with the spirit of a
            support group, where the whole point is that you can walk in as you
            are. But the request is rarely about doubt. People come to recovery
            and group sessions carrying obligations from the rest of their lives,
            and a simple record helps them meet those obligations with dignity.
          </p>
          <p>Common reasons a member may need proof include:</p>
          <ul>
            <li>
              <strong>Court cards or probation requirements</strong> — a
              condition of a sentence or supervision may be a set number of
              meetings, with proof submitted to a probation officer or the court.
            </li>
            <li>
              <strong>Treatment and outpatient programs</strong> — an intensive
              outpatient or aftercare plan may ask members to attend outside
              meetings and bring back a record.
            </li>
            <li>
              <strong>Employers and licensing boards</strong> — some
              return-to-work agreements or professional monitoring programs ask
              for ongoing evidence of participation.
            </li>
            <li>
              <strong>Personal accountability</strong> — sometimes a member just
              wants their own honest log of the work they have put in.
            </li>
          </ul>
          <p>
            What each of these accepts is different, and it changes over time and
            from one jurisdiction to the next. The most helpful thing a member
            can do is ask, plainly, what format their program or court accepts
            before assuming any single document will do.
          </p>

          <h2 id="contains">What a credible attendance record contains</h2>
          <p>
            Whatever the format — a paper card, a letter, or an exported log — a
            record tends to be trusted when it answers the obvious questions
            without anyone having to take it on faith. For an online meeting,
            that usually means:
          </p>
          <ul>
            <li>
              <strong>The date</strong> of the meeting, and ideally the day of
              the week.
            </li>
            <li>
              <strong>The meeting name</strong> or group — a recognizable name
              rather than a random &ldquo;abc-defg-hij&rdquo; Meet code.
            </li>
            <li>
              <strong>Join and leave times</strong>, so it is clear the member
              was present for the full session, not just for a moment.
            </li>
            <li>
              <strong>Facilitator confirmation</strong> — a name, a signature,
              or a note from the person who ran the meeting attesting that the
              record is accurate.
            </li>
          </ul>
          <p>
            None of this needs to be elaborate. A short, dated line that names
            the meeting, shows the member was there start to finish, and is
            confirmed by the facilitator is often exactly what a program is
            looking for. The aim is something a coordinator can read once and
            trust — not a forensic document.
          </p>

          <h2 id="produce">How a facilitator can produce one privately</h2>
          <p>
            If you facilitate an online AA, NA, or group session on Google Meet,
            you are usually the person best placed to provide proof — you can see
            who was in the room and for how long. The challenge is doing it
            without turning every meeting into paperwork, and without recording
            anything you should not. A lightweight attendance tracker like{" "}
            <a href="/">Trackr</a> handles the logging so you can stay present
            with the group:
          </p>
          <ol>
            <li>
              Add Trackr to Chrome once (it is free), and open your Google Meet
              as you normally would.
            </li>
            <li>
              As people join, Trackr checks each name off and notes when they
              joined and left — no audio, no video, just the participant list and
              timestamps.
            </li>
            <li>
              After the meeting, rename it to something recognizable
              (&ldquo;Thursday 7pm Group&rdquo;), fix any nicknames or display
              names, and add a confirmation note where it is needed.
            </li>
            <li>
              Export the session — or a single member&apos;s line — to CSV,
              Google Sheets, or PDF, and share only that with the member who
              asked for it.
            </li>
          </ol>
          <p>
            Because Trackr keeps a history across meetings, a member who needs
            several sessions documented does not have to ask you to reconstruct
            weeks of memory — the dates and times are already there to pull from.
            For more on the mechanics, see our walkthrough on{" "}
            <a href="/blog/how-to-track-attendance-in-google-meet">
              how to track attendance in Google Meet
            </a>{" "}
            and the broader{" "}
            <a href="/blog/google-meet-attendance-tracker">
              Google Meet attendance tracker guide
            </a>
            .
          </p>

          <div className="tip">
            <span className="tip-ic">!</span>
            <p>
              A gentle privacy note: keep the record to the minimum a member
              actually needs. You do not have to log everyone the same way, and
              you never have to share one member&apos;s information with another.
              When a member no longer needs their proof, it is reasonable to
              delete their entry.
            </p>
          </div>

          <h2 id="privacy">Privacy &amp; anonymity that matter here</h2>
          <p>
            Recovery groups run on anonymity and trust, so any record-keeping has
            to be handled with more care than a typical class roster. A few
            principles go a long way:
          </p>
          <ul>
            <li>
              <strong>Local-only by default.</strong> Trackr stores everything on
              the facilitator&apos;s own computer. There is no Trackr account and
              no cloud — nothing is uploaded to a server, so there is no shared
              database of who attended a recovery meeting.
            </li>
            <li>
              <strong>No audio or video recording, ever.</strong> Nothing said in
              the room is captured. The log is limited to names and times, which
              keeps the content of the meeting exactly where it belongs — in the
              room.
            </li>
            <li>
              <strong>Consent first.</strong> Tell the group you keep a simple
              attendance record, the same way an in-person meeting might pass a
              sign-in sheet, and let members choose how they appear.
            </li>
            <li>
              <strong>Handle names sensitively.</strong> Many members prefer a
              first name and last initial, or a chosen display name. Because you
              can edit names in Trackr, you can respect that without storing more
              than someone is comfortable with.
            </li>
          </ul>
          <p>
            For group therapy specifically, where confidentiality is a clinical
            obligation rather than a custom, a local-only log fits naturally into
            an existing workflow — see our page{" "}
            <a href="/for-therapists">for therapists</a> on keeping attendance
            records that never leave your computer.
          </p>
          <p>
            A final, important caveat: a private attendance log is a faithful
            record of who was present, but it does not by itself carry legal
            weight. Whether a court, program, or employer treats it as valid
            proof is up to them, and those rules vary. Encourage members to
            confirm what their program accepts, and offer your facilitator
            confirmation in whatever form helps them meet that bar.
          </p>

          <CtaBand
            title={
              <>
                Keep a record your group can <em>trust.</em>
              </>
            }
            sub="Trackr logs Google Meet attendance locally — no audio, no video, no cloud — so you can give members the proof they need without compromising their privacy. Free, no sign-up."
          />

          <h2 id="faq">Frequently asked questions</h2>
          <div className="faq" style={{ maxWidth: "none" }}>
            {faq.map((it, i) => (
              <details key={i} open={i === 0}>
                <summary>
                  {it.q}
                  <span className="plus">+</span>
                </summary>
                <p>{it.a}</p>
              </details>
            ))}
          </div>

          <div className="article-foot">
            <span className="by">Written by the Trackr team</span>
            <a
              className="btn btn-ghost"
              href={CHROME_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Add to Chrome — free
            </a>
          </div>

          <RelatedPosts
            items={[
              {
                href: "/for-therapists",
                title: "Google Meet attendance for therapists & group sessions",
                note: "For therapists",
              },
              {
                href: "/blog/how-to-track-attendance-in-google-meet",
                title: "How to track attendance in Google Meet",
                note: "Guide",
              },
              {
                href: "/blog/google-meet-attendance-tracker",
                title: "Google Meet attendance tracker: the complete guide",
                note: "Guide",
              },
            ]}
          />
        </div>
      </article>

      <Footer />
    </>
  );
}
