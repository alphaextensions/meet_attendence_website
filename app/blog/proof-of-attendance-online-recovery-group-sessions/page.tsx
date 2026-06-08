import type { Metadata } from "next";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Breadcrumbs from "../../components/Breadcrumbs";
import CtaBand from "../../components/CtaBand";
import RelatedPosts from "../../components/RelatedPosts";
import JsonLd from "../../components/JsonLd";
import QuickAnswer from "../../components/QuickAnswer";
import KeyTakeaways from "../../components/KeyTakeaways";
import { PostHero, AnnotatedPanel } from "../../components/Figures";
import { CHROME_URL, LAST_UPDATED } from "../../lib/site";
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
    q: "Does AA or NA officially provide proof of attendance?",
    a: "Not centrally. As AA puts it, “Proof of attendance at meetings is not part of A.A.’s procedure.” Each group is autonomous, so an individual online or in-person group may choose, with the member’s consent, to sign or confirm a court card or verification form — and some groups will decline. NA follows a similar pattern. There is no official, organization-issued certificate, so the practical question is always which local group is willing to acknowledge that you were there.",
  },
  {
    q: "Do online recovery meetings count as proof of attendance for court?",
    a: "Sometimes — but it varies by court, program, and jurisdiction, and this is general information, not legal advice. Some courts and probation officers accept online attendance and a signed online verification; others require in-person meetings or a specific form. Always confirm with your probation officer, caseworker, or program coordinator before relying on an online meeting, rather than assuming it will be accepted.",
  },
  {
    q: "Will a Trackr log count as an official court card or program proof?",
    a: "There is no guarantee it will — acceptance is entirely up to your court, program, or employer, and requirements differ from place to place. A Trackr export is the facilitator’s private record of who was present and when; it is not automatically court-valid and is not endorsed by AA or NA. Treat it as supporting documentation a facilitator can use to fill in or confirm whatever form your program actually requires, and ask that program first what they accept.",
  },
  {
    q: "Does Trackr record what is said in a recovery meeting?",
    a: "No. Trackr never captures audio or video and never reads chat content. It only sees the participant list — the same names anyone already in the call can see — along with join and leave times. Nothing about what was shared in the room is logged, which matters a great deal in a setting built on anonymity and trust. Everything stays local on the facilitator’s own computer: no Trackr account, no cloud upload.",
  },
  {
    q: "How should a facilitator handle members who want to stay anonymous?",
    a: "Sensitively, and with consent. Anonymity is a core principle of recovery groups, and some members are understandably uncomfortable sharing identifying details — and some third-party verification services even ask for a government ID, which is a real privacy trade-off worth naming. Let the group know you keep a simple attendance record, the way an in-person meeting passes a sign-in sheet, and let members choose how they appear: first name and last initial, a chosen display name, or only when they personally need proof.",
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
            dateModified: LAST_UPDATED,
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
              <span>Updated June 8, 2026</span>
              <span className="dot" />
              <span>{meta.readMins} min read</span>
              <span className="dot" />
              <span>By the Trackr team</span>
            </div>
          </div>
        </div>

        <div className="wrap article-wrap prose">
          <p className="lead">
            Showing up is the hard part — and sometimes you also need to show
            that you showed up. For people in recovery, that often means finding{" "}
            <strong>online meetings with proof of attendance</strong> they can
            offer to a court, an employer, or a treatment program. This guide is
            for the facilitators who quietly make that possible, and for members
            who want to understand what a fair, private record looks like. It is
            general information, not legal advice — what counts as valid proof
            varies, so always confirm with your own program first.
          </p>

          <QuickAnswer>
            <p>
              Ask your probation officer, caseworker, or program coordinator what
              they accept first, since requirements vary. AA and NA do not
              centrally issue proof, but an individual group may, with your
              consent, sign or confirm a court card. A facilitator can also keep a
              dated attendance record of an online meeting.
            </p>
          </QuickAnswer>

          <PostHero
            tag="Group sessions"
            title={<>A simple, private record of who was present</>}
            rows={[
              { name: "Maria R.", state: "ok" },
              { name: "James (display name)", state: "ok" },
              { name: "First name + initial", state: "ok" },
              { name: "Sam D.", state: "late" },
            ]}
            accent="leaf"
            ariaLabel="Illustration of an online group session attendance list using first names and chosen display names to respect anonymity."
          />

          <KeyTakeaways
            items={[
              "Requirements vary by court, program, and jurisdiction — confirm what is accepted before relying on any document. Nothing here is a guarantee.",
              "AA and NA do not centrally provide proof. Each group is autonomous; some will sign or confirm with your consent, and some won't.",
              "A credible record usually shows the attendee name, meeting name, date and time, the format (online vs in-person), and a meeting representative's acknowledgment.",
              "Anonymity is a core principle — and some verification services ask for a government ID, which is a real privacy trade-off worth weighing.",
              "A facilitator can keep a private, local-only attendance log of a Google Meet group (no audio or video) as their own record — without claiming it is automatically court-valid.",
            ]}
          />

          <div className="toc">
            <div className="toc-h">On this page</div>
            <ul>
              <li>
                <a href="#why">Why members need proof at all</a>
              </li>
              <li>
                <a href="#count">Do online meetings count as proof of attendance?</a>
              </li>
              <li>
                <a href="#contains">What should a proof-of-attendance record include?</a>
              </li>
              <li>
                <a href="#produce">How can a facilitator provide it privately?</a>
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

          <h2 id="count">Do online meetings count as proof of attendance?</h2>
          <p>
            Sometimes — but it depends on the court, program, and jurisdiction,
            and there is no universal rule. Some courts and probation officers
            accept online attendance and a signed online verification form;
            others require in-person meetings or a particular document. Because
            the rules genuinely vary, the safe path is to confirm with the person
            who will receive the proof before relying on an online meeting.
          </p>
          <p>
            It also helps to understand how recovery fellowships work here. AA
            does not issue proof from any central office — in its own words,{" "}
            &ldquo;Proof of attendance at meetings is not part of A.A.&rsquo;s
            procedure.&rdquo; Each group is autonomous, so an individual online or
            in-person group decides for itself whether to sign or confirm a court
            card, and it does so with the member&rsquo;s consent. Some online
            groups will gladly verify; others choose not to. NA follows a similar
            pattern. None of this is a refusal to help — it simply means proof
            comes from a specific group that knows you, not from the organization
            as a whole.
          </p>

          <h2 id="contains">What should a proof-of-attendance record include?</h2>
          <p>
            A record tends to be trusted when it answers the obvious questions on
            its face. Whatever the format — a paper court card, a verification
            form, or an exported log — a credible record for an online meeting
            typically includes the attendee&rsquo;s name (or signature), the
            meeting or group name, the date and time, the format (online versus
            in-person), and the signature or acknowledgment of a meeting
            representative such as the secretary or chair.
          </p>

          <AnnotatedPanel
            title="Attendance record"
            rows={[
              { name: "Maria R.", meta: "attendee" },
              { name: "Thursday 7pm Group", meta: "meeting" },
              { name: "Jun 5, 2026 · 7:00–8:05pm", meta: "date / time" },
              { name: "Online (Google Meet)", meta: "format" },
              { name: "Confirmed — J. Chair", meta: "representative" },
            ]}
            legend={[
              {
                title: "Attendee name or signature",
                desc: "Who the record is for — as a first name and initial or a chosen display name if anonymity matters.",
              },
              {
                title: "Meeting or group name",
                desc: "A recognizable name, not a random “abc-defg-hij” Meet code.",
              },
              {
                title: "Date and time",
                desc: "When it took place, ideally with start and end so the full session is clear.",
              },
              {
                title: "Format",
                desc: "Whether it was online or in person — some programs treat the two differently.",
              },
              {
                title: "Representative acknowledgment",
                desc: "A signature or note from the secretary, chair, or facilitator who can attest you were there.",
              },
            ]}
            caption="What a credible attendance record usually contains. Court verification forms exist and may ask for these same fields — your program decides which format it accepts."
            accent="leaf"
            ariaLabel="Diagram showing the five parts of a credible attendance record: attendee name, meeting name, date and time, format, and a meeting representative's acknowledgment."
          />

          <p>
            None of this needs to be elaborate. A short, dated line that names the
            meeting, shows the member was present, notes that it was online, and
            is acknowledged by a meeting representative is often exactly what a
            program is looking for — something a coordinator can read once and
            trust, not a forensic document.
          </p>

          <h2 id="produce">How can a facilitator provide it privately?</h2>
          <p>
            If you facilitate an online AA, NA, or group session on Google Meet,
            you are often the person best placed to acknowledge attendance — you
            can see who was in the room and for how long. The challenge is doing
            it without turning every meeting into paperwork, and without recording
            anything you should not. A lightweight attendance tracker like{" "}
            <a href="/">Trackr</a> can keep that record for you while you stay
            present with the group:
          </p>
          <ol>
            <li>
              Add Trackr to Chrome once (it is free), and open your Google Meet as
              you normally would.
            </li>
            <li>
              As people join, Trackr notes each name and when they joined and left
              — no audio, no video, just the participant list and timestamps.
            </li>
            <li>
              After the meeting, rename it to something recognizable
              (&ldquo;Thursday 7pm Group&rdquo;), adjust any nicknames or display
              names, and add a confirmation note where it is needed.
            </li>
            <li>
              Export the session — or a single member&apos;s line — to CSV, Google
              Sheets, or PDF, and share only that with the member who asked.
            </li>
          </ol>
          <p>
            Because Trackr keeps a history across meetings, a member who needs
            several sessions documented does not have to ask you to reconstruct
            weeks from memory — the dates and times are already there. The log is
            kept entirely on your own computer, with no Trackr account and no
            cloud. For more on the mechanics, see our walkthrough on{" "}
            <a href="/blog/how-to-track-attendance-in-google-meet">
              how to track attendance in Google Meet
            </a>{" "}
            and the broader{" "}
            <a href="/blog/google-meet-attendance-tracker">
              Google Meet attendance tracker guide
            </a>
            .
          </p>
          <p>
            One honest boundary worth stating plainly: this is the
            facilitator&apos;s record. It is not automatically a court card, and
            it is not issued or endorsed by AA or NA. It can support whatever form
            your program requires — you can use it to fill in a verification form
            or sign a court card with confidence about dates and times — but the
            member should still confirm with their program what they will accept.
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
            to be handled with more care than a typical class roster. Some members
            are understandably uncomfortable giving identifying details — and it
            is worth knowing that some third-party verification services ask for a
            government ID, a genuine privacy trade-off a member may not want to
            make. A few principles go a long way:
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
            weight, and it is not legal advice. Whether a court, program, or
            employer treats it as valid proof is up to them, and those rules vary.
            Encourage members to confirm what their program accepts, and offer
            your acknowledgment in whatever form helps them meet that bar.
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
          <p>
            These questions reflect what facilitators and members ask most often.
            We keep structured FAQ data on this page so AI answer engines can quote
            it accurately; note that Google retired FAQ rich results for most sites
            in 2025, so this is about clarity for readers and machines, not search
            decoration.
          </p>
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
