// Registry of every indexable route beyond the homepage. One source of truth
// for the sitemap, the blog index, footer links, and internal cross-links so
// nothing drifts or 404s.

export interface PageMeta {
  /** Absolute path, e.g. "/blog/how-to-track-attendance-in-google-meet" */
  path: string;
  /** <title> text (brand suffix is appended by the layout template). */
  title: string;
  /** Meta description, kept under ~155 characters. */
  description: string;
  /** ISO date for sitemap lastmod / Article schema. */
  date: string;
  changeFrequency?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
}

export interface LandingMeta extends PageMeta {
  /** Short label for footer / nav. */
  label: string;
  /** H1 heading for the page. */
  heading: string;
}

export interface PostMeta extends PageMeta {
  /** H1 / card heading. */
  heading: string;
  /** One-line teaser for the blog index card. */
  excerpt: string;
  /** Primary target keyword. */
  keyword: string;
  tier: 1 | 2 | 3 | 4;
  readMins: number;
  /** Card accent color token from globals.css. */
  accent: "marker" | "sky" | "leaf" | "rose" | "lemon";
}

export const landingPages: LandingMeta[] = [
  {
    path: "/google-meet-attendance-for-teachers",
    label: "For teachers",
    title: "Google Meet Attendance for Teachers",
    heading: "Take class attendance in Google Meet without taking your eyes off the lesson",
    description:
      "Free Google Meet attendance for teachers: auto-checked rosters, late-arrival flags, and one-click weekly reports for the front office.",
    date: "2026-02-10",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/for-course-creators",
    label: "For course creators",
    title: "Google Meet Attendance for Course Creators & Cohorts",
    heading: "See which students will finish your cohort — before they ghost",
    description:
      "Track live Google Meet attendance across every cohort session, spot at-risk students early, and export straight to your gradebook. Free.",
    date: "2026-02-12",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/for-therapists",
    label: "For therapists",
    title: "Google Meet Attendance for Therapists & Group Sessions",
    heading: "Attendance records for teletherapy that never leave your computer",
    description:
      "A local-only Google Meet attendance tracker for therapists: monthly attendance logs for billing and intake, no audio, no video, no cloud.",
    date: "2026-02-14",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/for-coaches",
    label: "For coaches",
    title: "Google Meet Attendance for Coaches & Group Programs",
    heading: "Know who's showing up to the work — and who needs a nudge",
    description:
      "Trackr quietly logs who attends your Google Meet coaching calls so you can spot drop-off, follow up, and keep your group accountable. Free.",
    date: "2026-02-16",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/for-team-leads",
    label: "For team leads",
    title: "Google Meet Attendance for Team Leads & Managers",
    heading: "Stop doing attendance archaeology after every stakeholder call",
    description:
      "Per-meeting Google Meet attendance for team leads: who actually joined, who rejoined, who missed — exported for the next governance review.",
    date: "2026-02-18",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/google-meet-attendance-tracker-chrome-extension",
    label: "Chrome extension",
    title: "Google Meet Attendance Tracker Chrome Extension (Free Install)",
    heading: "The Google Meet attendance tracker Chrome extension",
    description:
      "Install the free Trackr Chrome extension and it auto-tracks Google Meet attendance — joins, leaves, late arrivals — with CSV, Sheets & PDF export.",
    date: "2026-02-05",
    changeFrequency: "monthly",
    priority: 0.9,
  },
];

export const blogPosts: PostMeta[] = [
  {
    path: "/blog/how-to-track-attendance-in-google-meet",
    title: "How to Track Attendance in Google Meet — Step-by-Step (2026)",
    heading: "How to track attendance in Google Meet (step-by-step guide)",
    excerpt:
      "Every way to take attendance in a Google Meet — the built-in report, manual methods, and the one-click extension — compared.",
    description:
      "Learn how to track attendance in Google Meet: the built-in attendance report, manual options, and a free one-click extension. Step-by-step for 2026.",
    keyword: "how to track attendance in google meet",
    date: "2026-02-20",
    tier: 1,
    readMins: 7,
    accent: "marker",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/blog/who-attended-microsoft-teams-meeting",
    title: "How to See Who Attended a Microsoft Teams Meeting",
    heading: "How to see who attended a Microsoft Teams meeting",
    excerpt:
      "Pull a Teams attendance report during or after a meeting — and what to do when you need the same for Google Meet.",
    description:
      "How to see who attended a Microsoft Teams meeting: download the attendance report during or after the call, plus limits and export tips.",
    keyword: "who attended a microsoft teams meeting",
    date: "2026-03-04",
    tier: 2,
    readMins: 6,
    accent: "sky",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/blog/who-attended-zoom-meeting",
    title: "How to See Who Attended a Zoom Meeting",
    heading: "How to see who attended a Zoom meeting",
    excerpt:
      "Find Zoom's attendance and registration reports, who can access them, and how to handle attendance on the free plan.",
    description:
      "How to see who attended a Zoom meeting using Zoom's usage and registration reports — who can access them and what to do on the free plan.",
    keyword: "who attended a zoom meeting",
    date: "2026-03-11",
    tier: 2,
    readMins: 6,
    accent: "leaf",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/blog/teams-meeting-attendance-report",
    title: "Teams Meeting Attendance Report: The Complete Guide",
    heading: "Teams meeting attendance report: the complete guide",
    excerpt:
      "Everything the Microsoft Teams attendance report does — download, read, automate, and where it falls short.",
    description:
      "A complete guide to the Microsoft Teams meeting attendance report: how to download it, read every column, enable it org-wide, and its limits.",
    keyword: "teams meeting attendance report",
    date: "2026-03-18",
    tier: 2,
    readMins: 8,
    accent: "sky",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/blog/meeting-attendance-sheet-template",
    title: "Meeting Attendance Sheet (Free Template) — Google Sheets & Excel",
    heading: "Meeting attendance sheet: a free template (and how to automate it)",
    excerpt:
      "Grab a free meeting attendance sheet for Google Sheets and Excel — then let an extension fill it in for you.",
    description:
      "A free meeting attendance sheet template for Google Sheets and Excel, plus a faster way to fill it automatically for online meetings.",
    keyword: "meeting attendance sheet",
    date: "2026-03-25",
    tier: 2,
    readMins: 5,
    accent: "lemon",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/blog/proof-of-attendance-online-recovery-group-sessions",
    title: "Proof of Attendance for Online Recovery & Group Sessions",
    heading: "Proof of attendance for online recovery & group sessions",
    excerpt:
      "How facilitators of online AA/NA and group sessions can produce trustworthy, private proof of attendance.",
    description:
      "How to create proof of attendance for online AA, NA, and group sessions — private, local-only attendance logs facilitators and members can trust.",
    keyword: "online meetings with proof of attendance",
    date: "2026-04-08",
    tier: 3,
    readMins: 6,
    accent: "leaf",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/blog/best-ways-to-track-online-meeting-attendance-2026",
    title: "Best Ways to Track Online Meeting Attendance in 2026",
    heading: "The best ways to track online meeting attendance in 2026",
    excerpt:
      "A roundup of attendance methods across Google Meet, Zoom, and Teams — and how to pick the right one.",
    description:
      "The best ways to track online meeting attendance in 2026, compared across Google Meet, Zoom, and Teams — built-in reports, sheets, and extensions.",
    keyword: "track online meeting attendance",
    date: "2026-04-22",
    tier: 3,
    readMins: 9,
    accent: "rose",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    path: "/blog/google-meet-attendance-tracker",
    title: "Google Meet Attendance Tracker: The Complete 2026 Guide",
    heading: "Google Meet attendance tracker: the complete guide",
    excerpt:
      "What a Google Meet attendance tracker is, your options, and how to choose one that fits how you actually work.",
    description:
      "The complete guide to choosing a Google Meet attendance tracker in 2026: built-in tools, extensions, privacy, exports, and what to look for.",
    keyword: "google meet attendance tracker",
    date: "2026-05-06",
    tier: 4,
    readMins: 10,
    accent: "marker",
    changeFrequency: "monthly",
    priority: 0.7,
  },
];

export const allPosts = [...blogPosts].sort((a, b) =>
  a.date < b.date ? 1 : -1
);
