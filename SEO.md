# Trackr SEO — implementation log & playbook

Canonical domain: **https://newbigtools.com**

This file records what was built in code (Phases 1–3) and the off-site work that
has to happen outside the repo (Phases 4–5).

---

## Phase 1 — Technical foundation ✅ (in code)

| Item | Where |
| --- | --- |
| Keyword-led `<title>` + 155-char description | `app/layout.tsx` (`metadata`) |
| Per-page title template `%s · Trackr` | `app/layout.tsx` |
| Self-referencing canonical on every page | `metadata.alternates.canonical` in each `page.tsx` |
| `robots` meta = index, follow (+ googleBot rules) | `app/layout.tsx` |
| Open Graph tags (title, desc, url, type, image, locale, site_name) | `app/layout.tsx` + per-page `openGraph` |
| Twitter Card = `summary_large_image` | `app/layout.tsx` |
| 1200×630 OG image (generated, warm-paper design) | `app/opengraph-image.tsx` + `app/twitter-image.tsx` (template in `app/lib/og-image.tsx`) |
| Favicon (generated) | `app/icon.tsx` |
| `SoftwareApplication` JSON-LD (offer £0, aggregateRating) | `app/lib/schema.ts` → homepage + landing pages |
| `FAQPage` JSON-LD (from the real on-page FAQ) | `app/lib/schema.ts`, fed by `app/lib/faq.ts` |
| `Organization` + `WebSite` JSON-LD (site-wide) | `app/layout.tsx` |
| `Article` + `BreadcrumbList` JSON-LD | every blog post |
| `sitemap.xml` | `app/sitemap.ts` (auto-includes all routes via `app/lib/content.ts`) |
| `robots.txt` (points at sitemap) | `app/robots.ts` |

**Edit claims in one place:** rating value/count and the "12k+ educators" number
live in `app/lib/site.ts`. Update there and the schema follows.

## Phase 2 — Site architecture ✅ (in code)

- `/blog` — resource hub, cards generated from the content registry.
- Audience landing pages: `/google-meet-attendance-for-teachers`,
  `/for-course-creators`, `/for-therapists`, `/for-coaches`, `/for-team-leads`.
- Commercial/install page: `/google-meet-attendance-tracker-chrome-extension`.
- Nav + Footer rewired to link these real pages (no more dead `#` links).

## Phase 3 — Content ✅ (in code)

All posts live under `app/blog/<slug>/page.tsx`. Metadata for each is in
`app/lib/content.ts` (one source of truth for sitemap + blog index + links).

- **Tier 1:** `how-to-track-attendance-in-google-meet`
- **Tier 2:** `who-attended-microsoft-teams-meeting`, `who-attended-zoom-meeting`,
  `teams-meeting-attendance-report`, `meeting-attendance-sheet-template`
- **Tier 3:** `proof-of-attendance-online-recovery-group-sessions`,
  `best-ways-to-track-online-meeting-attendance-2026` (topical hub — links to all)
- **Tier 4 (pillar):** `google-meet-attendance-tracker`

On-page rules are baked into the shared components/CSS: one keyworded `<h1>`,
keyword in the first 100 words, internal links up to landing pages + down to the
install CTA, unique <155-char meta description, `.compare` tables, FAQ accordions.

**To add a post later:** add an entry to `blogPosts` in `app/lib/content.ts`,
then create `app/blog/<slug>/page.tsx` modelled on
`app/blog/how-to-track-attendance-in-google-meet/page.tsx`. Sitemap + index update
themselves.

### Research, AEO & images pass (June 2026)

Every post was fact-checked against primary sources (Google Meet Help, Microsoft
Learn/Support, Zoom Help Center) and rewritten for **answer-engine optimization**:

- **Answer-first:** a `QuickAnswer` box (40–55 word direct answer) sits under each
  H1; H2s are phrased as the literal questions users ask; each section leads with
  a one-to-two sentence answer.
- **Scannability:** a `KeyTakeaways` (TL;DR) box near the top, comparison tables,
  and lists.
- **On-brand figures (no image files):** `PostHero`, `StepFlow`, and
  `AnnotatedPanel` are code-drawn SVG/CSS diagrams with `role="img"` + aria-label +
  `<figcaption>` for accessibility and context. Each post also has its own
  **generated 1200×630 share card** (`app/blog/<slug>/opengraph-image.tsx`).
- **Freshness:** `dateModified` is wired to `LAST_UPDATED` in `app/lib/site.ts`
  and shown as "Updated June 8, 2026 · By the Trackr team".

Key fact corrections applied: the Google Meet "5+ participants" rule was retired in
2022 (now 2+ for Education, no minimum for business) and the report is an emailed
**Google Sheets** file; Zoom's **free plan has no Usage reports** (15-month
retention); Teams' admin toggle is **"Attendance and engagement report"** and the
>120-participant in-meeting limit; the attendance-sheet formula uses an explicit
`COUNTIF`-over-`COUNTIF` denominator instead of fragile `COUNTA`.

> **FAQ rich-results caveat:** Google fully deprecated FAQ rich results
> (effective 2026-05-07). The `FAQPage` markup is kept because it stays
> machine-readable for AI answer engines/LLMs — but do **not** expect FAQ rich
> snippets in Google Search.

---

## Phase 4 — Authority & link building ⏳ (off-site — do manually)

Starting point per research: ~10 backlinks, Authority Score 0. Link acquisition
is what unlocks the competitive KD-40 terms, so start this in Week 2 and keep going.

**Directories & product discovery (natural, relevant — do first):**
- [ ] Product Hunt launch
- [ ] AlternativeTo (list as alternative to Google Meet attendance add-ons)
- [ ] Chrome Web Store category + a strong store listing (reviews matter, see below)
- [ ] "Best Chrome extensions for teachers" / edtech roundups (pitch for inclusion)
- [ ] G2 / Capterra / SaaS directories where a free tool is allowed
- [ ] Relevant subreddits & teacher/L&D communities (value-first, not spam)

**Guest posts & outreach:**
- [ ] Pitch "how to track attendance" expertise to education/edtech blogs and L&D newsletters
- [ ] Build the target list from a backlink-gap analysis of a ranking competitor
      (give me a competitor domain and I'll pull their referring domains)
- [ ] Teacher/coach/therapist community newsletters

**Reviews (affects store ranking + search CTR):**
- [ ] Add a gentle in-extension prompt asking happy users to review
- [ ] Reply to every Chrome Web Store review

## Phase 5 — Measurement ⏳ (off-site — set up Week 1)

**Search Console + Bing (verification hooks already wired):**
1. Add property for `https://newbigtools.com` in Google Search Console.
2. Choose the **HTML tag** method; copy the token.
3. Set env var `NEXT_PUBLIC_GSC_VERIFICATION=<token>` and redeploy — the
   verification meta tag is emitted automatically (`app/layout.tsx`).
4. Same for Bing Webmaster Tools via `NEXT_PUBLIC_BING_VERIFICATION=<token>`.
5. Submit `https://newbigtools.com/sitemap.xml` in both.

**Optional analytics:** the brand is privacy-first (local-only), so a
cookieless analytics tool (e.g. Plausible) fits better than GA. Not added by
default — add a `<Script>` in `app/layout.tsx` gated on an env var if wanted.

**Track monthly** (Search Console + a Domain Overview tool):
- Indexed pages (target: all 24 routes indexed)
- Ranking keywords (currently 0 → first goal: anything in top 100)
- Authority Score trend; referring domains (grow past 10)
- Impressions/clicks per published post

**Milestones:** month 3 → Tier 1 long-tail starts ranking; month 6 → Tier 2
Zoom/Teams terms (KD 23–30) reaching page one; KD-40 flagship terms are a
9–12 month target gated on Phase 4 links landing.
