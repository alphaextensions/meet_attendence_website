type Color = "marker" | "sky" | "leaf" | "rose" | "lemon";

interface Persona {
  color: Color;
  initial: string;
  name: string;
  role: string;
  quote: string;
  helps: string[];
}

const personas: Persona[] = [
  {
    color: "marker",
    initial: "A",
    name: "Aisha",
    role: "Middle school teacher · Houston",
    quote:
      "I used to keep a notebook beside my laptop and tick names off in real time. By the time class ended I'd be on the wrong page. Now I don't think about it.",
    helps: [
      "Class roster auto-checked, with late-arrival flags for parent emails",
      "Weekly summary PDF for the principal — one click",
      "Catches kids who sneak out at 8:55",
    ],
  },
  {
    color: "sky",
    initial: "M",
    name: "Marcus",
    role: "Course creator · 6-week cohort",
    quote:
      "Live attendance is a leading indicator of completion. Trackr's history view tells me which student to email on Wednesday before they ghost on Thursday.",
    helps: [
      "Cross-session view: who's at risk of dropping",
      "CSV straight into the gradebook",
      "Bot filtering — Otter and friends don't pollute your stats",
    ],
  },
  {
    color: "leaf",
    initial: "D",
    name: "Dr. Lin",
    role: "Therapist · group sessions",
    quote:
      "I needed something that doesn't record audio or video — just dates of attendance for billing. Local-only was the dealbreaker. Nothing else fit.",
    helps: [
      "Zero data leaves your computer — HIPAA-friendly posture",
      "Monthly attendance log for insurance & intake notes",
      "Edit attendance after the fact (no destructive logs)",
    ],
  },
  {
    color: "rose",
    initial: "P",
    name: "Priya",
    role: "L&D lead · Workspace SMB",
    quote:
      "I run twelve onboarding sessions a quarter. I don't want a per-seat SaaS — I want a free thing that exports to the spreadsheet I already have.",
    helps: [
      "Push to Google Sheets in one click",
      "Late-threshold per training (different rules for different cohorts)",
      "Works for whoever installs it — no admin rollout",
    ],
  },
  {
    color: "lemon",
    initial: "J",
    name: "Jordan",
    role: "Run club & church group",
    quote:
      "People love being noticed. When I send the “we missed you last week” message, they show up the next time. Trackr tells me who to send it to.",
    helps: [
      "Spot the “haven't been in 3 weeks” pattern automatically",
      "Email export — paste straight into your community newsletter",
      "Free forever, even with 100+ members",
    ],
  },
  {
    color: "marker",
    initial: "N",
    name: "Nadia",
    role: "Program manager · stakeholder calls",
    quote:
      "I run a steering committee with 14 stakeholders across 3 timezones. “Was VP-X actually on the call?” used to be a 20-minute archaeology dig.",
    helps: [
      "Per-meeting timeline with rejoins, so you know who really attended",
      "Renamed meeting codes — “abc-defg” becomes “Steering Cmte”",
      "PDF report for the next governance review",
    ],
  },
];

export default function Personas() {
  return (
    <section id="who">
      <div className="wrap">
        <div className="section-head">
          <div className="kicker">made for the people who keep rosters</div>
          <h2>
            If you&apos;ve ever asked <em>&ldquo;who&apos;s missing today?&rdquo;</em>
          </h2>
          <p>
            Trackr was built for the folks who actually do the showing-up work
            — not the engineers who built the meeting tool. Find yourself
            below.
          </p>
        </div>

        <div className="personas">
          {personas.map((p, idx) => (
            <div className="persona" data-color={p.color} key={`${p.name}-${idx}`}>
              <div className="tape"></div>
              <div className="pic">{p.initial}</div>
              <h3>{p.name}</h3>
              <div className="role">{p.role}</div>
              <blockquote>{p.quote}</blockquote>
              <ul className="helps">
                {p.helps.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
