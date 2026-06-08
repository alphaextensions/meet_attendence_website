// Shared FAQ data — consumed by both the on-page <Faq> component and the
// FAQPage JSON-LD so the visible Q&A and the structured data never drift.

export interface FaqItem {
  q: string;
  a: string;
  open?: boolean;
}

export const homepageFaq: FaqItem[] = [
  {
    open: true,
    q: "Wait — really free?",
    a: "Really, actually, completely free. No trial, no premium tier, no “free for 30 days.” It's a side-project built by one developer who got tired of taking attendance manually. The only “catch” is that support is best-effort email.",
  },
  {
    q: "Do my students/clients/team get notified?",
    a: "Trackr only sees what's on screen — the same participant list anyone in the meeting can see. It doesn't notify anyone. That said, we recommend telling your group you're keeping attendance, just like you would in a physical room.",
  },
  {
    q: "Can I edit the attendance after the meeting?",
    a: "Yes. Rename meetings (“abc-defg-hij” → “Tuesday Cohort”), correct typos in names, mark someone as present if they joined by phone, add a note. Your edits live alongside the raw log — nothing destructive.",
  },
  {
    q: "Will it work for a class of 50? Of 200?",
    a: "Yep. Trackr scales to whatever Meet does. Big lectures, small group therapy, all-hands of 300 — same experience, same export.",
  },
  {
    q: "What about other meeting tools — Zoom, Teams?",
    a: "Today, Trackr is Google Meet only. Zoom and Teams are on the roadmap — drop a vote on the issues page for whichever you'd want next.",
  },
  {
    q: "I'm a therapist. Is this HIPAA-compliant?",
    a: "Trackr doesn't transmit, store, or process any PHI on our end — there is no “our end.” Everything stays on your device. That makes it a good fit for HIPAA-conscious workflows, but compliance is ultimately about your full setup; we're not a Business Associate.",
  },
  {
    q: "What if I uninstall? Do I lose everything?",
    a: "Uninstalling clears local storage, so yes. Export anything important first — there's also a one-click JSON backup in settings if you want to keep a portable copy.",
  },
];
