interface Note {
  cls: string;
  quote: string;
  who: string;
  small: string;
}

const notes: Note[] = [
  {
    cls: "t1",
    quote:
      "I caught a kid in my AP class who'd been logging in and immediately turning his camera off and stepping away. The duration column told me everything.",
    who: "Mr. Diallo",
    small: "11th grade history · Chicago",
  },
  {
    cls: "t2",
    quote:
      "My cohort's attendance went from 71% to 89% after I started sending “we missed you” emails on Wednesday. Took me five minutes a week.",
    who: "Lila Chen",
    small: "Course creator · 6-week design sprint",
  },
  {
    cls: "t3",
    quote:
      "Insurance wanted a year of dated session logs. I exported one CSV and was done in under a minute.",
    who: "Dr. Hassan",
    small: "Group therapy practice",
  },
  {
    cls: "t4",
    quote:
      "Our nonprofit board meets on Meet. The “who actually attended” record finally made our quorum tracking believable.",
    who: "Renée O.",
    small: "ED, community foundation",
  },
  {
    cls: "t5",
    quote:
      "I run a virtual run club. Trackr lets me see who's drifting away, so I can text them before they fully drop. Saved at least four people from quitting this season.",
    who: "Coach Bri",
    small: "Sunrise Runners",
  },
  {
    cls: "t6",
    quote:
      "I have ADHD. Anything that takes a roll-call task off my plate is sacred. This is now sacred.",
    who: "Sam K.",
    small: "K-5 math intervention",
  },
];

export default function Stories() {
  return (
    <section id="stories" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">a few notes from the wall</div>
          <h2>
            Real people, <em>real little victories.</em>
          </h2>
        </div>

        <div className="wall">
          {notes.map((n) => (
            <div className={`note ${n.cls}`} key={n.who}>
              <p>&ldquo;{n.quote}&rdquo;</p>
              <div className="who">
                <b>{n.who}</b>
                <small>{n.small}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
