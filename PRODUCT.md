# PRODUCT.md — Leonardo Bonaventura, personal site

Context layer for this site: who it is for, what it must do, what counts as
proof, and what it must never become. Visual identity lives in `DESIGN.md`;
surface discipline (web) is applied on top of both. Decisions recorded
11–12 December 2026; update this file when a decision changes, do not
regenerate it.

## What this is

A minimalist identity card, not a portfolio and not a showcase. Leonardo
does not have a developed portfolio: the concrete work is Cinema Milano
oggi and the job at Plannix, plus notes on what he works on and reads.
The site publishes notes on things that interest him or that he works on;
it does not need to be compatible with the Product Engineer positioning.
The title is a fact, the contents are free.

Canonical title, everywhere, no hedging: **Product Engineer, AI-first ·
TypeScript, React, AWS**. Never "AI Product Engineer" — he is a full-stack
TypeScript developer who heavily uses agentic coding tools, not an owner
of LLM features.

## Audience

People arriving from LinkedIn, GitHub or Instagram who want to understand
in 30 seconds who Leonardo is and what he has done. Not a conversion page
for hiring managers; it does not sell, it must be true and linkable.

After 30 seconds, three things must remain:

1. The title above.
2. A Product Engineer who works mostly on software architecture
   and developer experience; the site/blog is not only technical (psychology,
   reading, travel beside the work).
3. Two concrete things: Cinema Milano oggi and the work at Plannix.

[DA COMPILARE: any audience beyond the LinkedIn/GitHub/Instagram arrivals —
e.g. people met in person, conference contacts — and whether they need a
different first screen.]

The site's canonical address is https://leobo96.github.io, served by GitHub
Pages; the Vercel deploy is gone (27 Dec 2026).

## Surfaces and their jobs

One page, seven surfaces in editorial order (restructured by Leonardo,
12 Dec 2026): projects separated from notes, Letture a section again.
Mode per surface, not per site.

| Surface | Job | Mode |
|---|---|---|
| Home (name, job-title subtitle, one line) | Say who this is, immediately | Experience |
| About | One line (software architecture, developer experience, travel, reading, notes) and four study cards | Read |
| 96 Toolkit | The main story: one line on what it is and one feature built with it | Read |
| Projects | Plannix, 96 Toolkit (wiki and source links) and Cinema Milano oggi; real artifacts only, one line each, no numbers | Read |
| Notes | Unpublished notes, titles only, draft state declared once in the intro | Read |
| Stack | Favourites highlighted (architecture interest included), rest of the inventory open in a native disclosure | Read |
| Reading | Books he likes or recommends, title and author cards inside the site | Read |

No Persuade surface: there is nothing to convert. No Operate surface:
there is no task to complete. If either appears later, it is a decision
to record here first.

Contact is a route, not a call to action: LinkedIn, GitHub and Instagram
@leobo96, linked from the masthead, the rail or phone menu and
the footer — not repeated in About. No public email, no phone, no public CV link.

## Proof ledger

No CV numbers in the copy — decided 11 December 2026. Work is described
qualitatively as notes: what he did, why, what he decided, what he
learned. No impact metrics, no percentages, no counts. If a sentence
needs a number to stand, rewrite or cut it.

Usable facts, qualitative form only:

- Cinema Milano oggi: personal project, today's showtimes for Milan's
  independent cinemas, readable by film or by cinema, no ticketing.
  Public artifact, linkable, listed after Plannix.
- Plannix (present tense, confirmed): consolidating many Lambda functions
  into a few well-organised Hono apps, domain by domain; deploys faster
  and safer as a consequence, without figures.
- Customer support at Plannix: direct work with users, what it taught him
  about the product; a help centre built from real questions.
- 96 Toolkit: his working method written down as agent plugins (skills,
  agents, parallel reviewers, each working to a brief-to-report contract),
  linked once to the repository. He decides structure and trade-offs;
  agents implement; tests and checks verify.
- The Claude Code workflow Leonardo set up for the team at Plannix
  (confirmed by him, 24 Dec 2026).
- Path: BSc in Psychological Science, MSc in Communication Theory and
  Technology at Milano-Bicocca, certificate in product management;
  "Domain-Driven Design made simple" certificate (Avanscoperta, Feb 2026).
  Moneyfarm is not listed on the site (Leonardo, 25 Dec 2026). No grades, no years as claims.
- Languages: Italian native, English fluent. The site is in English at `/`
  and in Italian at `/it`, switched from a flag dropdown (26 Dec 2026). Copy is
  minimal: a heading and at most one line per section.
- Books (Letture section, restored 12 Dec 2026): *Conversations with
  David Foster Wallace* (ed. Stephen J. Burn; he named the Italian edition,
  24 Dec 2026), Rampini's
  *Oriente Occidente*, and, added 25 Dec 2026: *4321* and *Trilogia di New
  York* (Auster), *Psicotrappole* (Nardone), *Grandi dei* (Norenzayan),
  *Amici* (Dunbar), *I baffi* and *Io sono vivo, voi siete morti*
  (Carrère), *L'insostenibile leggerezza dell'essere* (Kundera), *L'arte
  del refactoring* (Fowler), *Clean Craftsmanship* (Martin), *Foundation*
  (Asimov) — English titles on the English page, Italian ones when the
  site is switched to Italian (25 Dec 2026) — listed in
  the site as books he likes or recommends, not as external links. One
  true line per book, never a review or rating, remains Leonardo's
  placeholder; the section intro says so once, rows stay clean
  title—author lines.
- Real-material anchors (12 Dec 2026): Leonardo's LinkedIn portrait in
  About, beside the path copy in a two-column grid. The hero stays
  typographic: the name at display size on a drafting grid, then 96
  Toolkit as a dark chapter with one feature built this way (23 Dec 2026).
  The example is a feature shipped at Plannix, with no link, numbers or
  internal names (Leonardo, 25 Dec 2026).
- External links open in a new tab (`target="_blank"`,
  `rel="noopener noreferrer"`, ↗ signal); internal anchors stay
  same-tab (Leonardo, 15 Dec 2026).
- Living marginalia (12 Dec 2026): one live datum only — Milan time,
  one per screen (in the footer).
  No bracket counts, no nav icons/numbers
  (adversarial review, 12 Dec 2026). Reading is an internal section:
  no footer book list; the rail and the phone menu carry its label (Leonardo, 12 Dec 2026). No other live data, no
  counters as proof.
- Stack section (restructured 12 Dec 2026): favourites
  highlighted with official marks shown monochrome and one dry line
  each — Build, Architecture (modular monolith, DDD, CQRS, event-driven:
  a declared strong interest, monochrome glyph instead of a brand mark),
  Backend & infra (AWS rich entry, Redis), Testing & tools (Storybook,
  Bruno, Oxlint + Oxfmt (migrated from Biome, 15 Dec 2026), Turborepo; developer experience beside architecture,
  as in the About opening line, and the test diamond), Product &
  observe (Sentry, PostHog, Intercom), Working with AI. React Hook Form
  is inventory only. Underneath, the rest of the inventory in a
  native `<details>` open by default (Leonardo, 15 Dec 2026: not
  collapsed, toggle stays, no-JS visible) in
  compact rows with a dedicated AWS row
  (Lambda, EventBridge, SQS, DynamoDB, CDK); Jest, Cypress and
  responsive/mobile-first removed as retired or obvious. No duplicates
  between favourites and inventory. No levels or years. No hardware or
  apps categories: undocumented, would be invented.
- About copy (26 Dec 2026): one line (software architecture, developer
  experience, travel, reading and notes) and four study cards. No CV summary.
  The portrait carries no caption and no treatment (full frame, 8px radius,
  hairline only). About repeats no contact links. The hero title is the job
  title (nowrap segments, middot never orphaned) with one line under it:
  "Product work in fintech at Plannix; Cinema Milano oggi on the side."

Not yet proof: the four in-session notes (Lambda→Hono, customer support,
AI method, Track decisions) are listed compactly with teasers but
unlinked until their bodies are published, the draft state declared
once in the section intro; "Track decisions, not clicks" is a proposal,
not built, and says so. Unsupported proof becomes a marked placeholder,
never an invented detail.

[DA COMPILARE: the evidence/example placeholders inside the four notes and
the one line per book — only Leonardo can supply these.]

## Constraints

- Not looking for anything: no availability line, no openness to
  opportunities, no double CTA, no proof strip, no slogan.
- No beliefs section, no timeline; "AI method" is a
  note, not a section.
- Voice: dry, proof-led, short, in English and in Italian. No hype, no emoji, no hashtags.
  A sentence earns its place or disappears.
- Entries link real artifacts (public repos, skills in the repo) so the
  index never promises notes that do not exist. Private repos excluded.
- The home's main story is 96 Toolkit: a still section after About (how a request runs); its two links sit on its
  card under Projects. No scroll effects (23 Dec 2026). Lambda to Hono stays a
  note.
- Interest is the inclusion criterion, not brand fit: dev-ex weight in
  the index is not a defect.

## Anti-goals

- A showcase that implies a portfolio he does not have.
- A hiring funnel: availability, CV download, contact form, metrics wall.
- Numbers as proof, in any surface, including this file's descendants.
- Content that needs the Product Engineer positioning to justify itself.
- Anything personal that fails the Instagram privacy filter.

## Success signals

The site works if a visitor from LinkedIn, GitHub or Instagram can say,
after half a minute, who Leonardo is, what he does at Plannix, and name
one concrete thing he built — and if every claim they read is backed by a
linked artifact or a note that exists.

[DA COMPILARE: whether success is measured at all (analytics, referrer
checks) or judged qualitatively, and the review cadence for keeping the
index current as notes get published.]

## Source and shipping

- Source of truth: the TanStack Start app on `main` in this repo (`src/`, static prerender).
- Shipping branch: `main` only. Build output (`index.html`, `assets/`,
  `stack/`, root images) is copied to the repo root, which GitHub Pages serves.

## Buttons

- The one call to action on the page is "Accept" on the analytics notice
  (24 Dec 2026): an action, not navigation, so it is not a link. Theme,
  language, menu and rail are controls of the page itself.
