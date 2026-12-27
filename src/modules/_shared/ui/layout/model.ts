/**
 * Site content — v4 copy decided 11 December 2026
 * (bozza-sito-v4-2026-12-11.md, brief-sito-contenuti.md).
 * Personal site, not a showcase: Home, About, Projects (product / AI),
 * Notes, Stack, Letture (restructured by Leonardo, 12 Dec 2026).
 * No CV numbers, no availability line, no public email.
 * Note entries are listed without links until their bodies are published.
 */

/* No nav numbers, no nav icons (adversarial review 12 Dec 2026):
   the label names the section, nothing decorates it. */
export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "toolkit", label: "Toolkit" },
  { id: "projects", label: "Projects" },
  { id: "notes", label: "Notes" },
  { id: "stack", label: "Stack" },
  { id: "letture", label: "Reading" },
] as const;

/** The LB signature (DESIGN.md, The LB Signature Rule): mark, magenta
 * rule, and the "notes, late" detail. One per screen. */
export const SIGNATURE = {
  mark: "LB",
  note: "notes, late",
} as const;

export type NavId = (typeof NAV_ITEMS)[number]["id"];

export const HOME = {
  name: "Leonardo Bonaventura",
  /* Rendered as two nowrap segments joined by a middot separator
     span (review87): on a phone the segments stack and the
     separator goes with the break, so no middot dangles at a line
     end or starts a line; joined, the text is the exact job title.
     One hero line only: the former second line previewed Projects,
     which the page itself then repeats. */
  titleSegments: ["Product Engineer, AI-first", "TypeScript, React, AWS"],
  lines: ["Product work in fintech at Plannix."],
};

/* Contact routes live in the masthead and the footer only;
   About no longer repeats them (adversarial review 12 Dec 2026). */
export const ABOUT = {
  paragraphs: [
    "I’m a Product Engineer. I work mostly on software architecture and developer experience.",
    "A BSc in Psychological Science, then an MSc in Communication Theory and Technology at Milano-Bicocca, then certificates in product management and Domain-Driven Design (Domain-Driven Design made simple, Avanscoperta). I now work on a fintech product at Plannix. The Plannix work itself is below.",
    "Travel, read, take notes late.",
  ],
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/leonardobonaventura/",
    },
    { label: "GitHub", href: "https://github.com/leobo96" },
    { label: "Instagram @leobo96", href: "https://www.instagram.com/leobo96/" },
  ],
};

export type Segment = { text: string; href?: string };

export type Entry = {
  title: string;
  /** Role line under the title, for a real but unlinked entry (the
      current job): it declares what the entry is without faking a
      link affordance. */
  meta?: string;
  /** Real-material proof image (a listing poster, not a UI screenshot),
      shown inside the entry beside its text. */
  image?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  /** Product logo lockup in the entry head (Leonardo, 16 Dec 2026):
      every product mark is the same squircle tile before the serif
      title. Third-party marks render grayscale (DESIGN.md, The
      Monochrome Marks Rule) so brand colours never enter the
      palette; `colour` is only for the 96* family mark.
      'asterisk' is the text-only family lockup. */
  logo?:
    | {
        src: string;
        alt: string;
        width: number;
        height: number;
        colour?: boolean;
      }
    | "asterisk";
  href: string | null;
  teaser: Segment[];
};

export type EntryGroup = {
  group: string;
  /** One intro line under the group heading (segments, may link). */
  intro?: Segment[];
  entries: Entry[];
};

/**
 * Product work, separated from notes (Leonardo, 12 Dec 2026). The current job
 * is a real, unlinked entry (role in its meta line, teaser from the CV) beside
 * Cinema Milano. 96 Toolkit has its own chapter (TOOLKIT). Linked entries point
 * at real artifacts only.
 */
export const PROJECT_GROUPS: EntryGroup[] = [
  {
    group: "Product projects",
    entries: [
      {
        title: "Plannix",
        logo: { src: "/plannix-tile.webp", alt: "", width: 30, height: 30 },
        meta: "Product Engineer · fintech, current role",
        href: "https://plannix.co",
        teaser: [
          {
            text: "Financial-planning product — Hono and event-driven backends on AWS, plus the Claude Code workflow I set up for the team.",
          },
        ],
      },
      {
        title: "Cinema Milano oggi",
        logo: { src: "/cinema-tile.webp", alt: "", width: 30, height: 30 },
        // Meta mirrors Plannix's role line (review94). No poster figure:
        // every product entry has the same ledger form, logo lockup only
        // (Leonardo, 16 Dec 2026).
        meta: "Side project · live",
        href: "https://cinema-milano-six.vercel.app",
        teaser: [
          {
            text: "Today's showtimes for Milan's independent cinemas, listed by film or by cinema. No ticketing. ",
          },
          {
            text: "Source on GitHub",
            href: "https://github.com/leobo96/cinema-milano",
          },
          { text: "." },
        ],
      },
    ],
  },
];

/** One line over the notes, saying they are drafts. */
export const NOTES_INTRO = "Notes I'm still writing.";

/** Notes: listed with teasers, unlinked until their bodies exist. */
export const NOTES: Entry[] = [
  {
    title: "Consolidating Lambda into Hono at Plannix",
    href: null,
    teaser: [
      {
        text: "My proposal; we moved many Lambda functions into a few well-organised Hono apps, domain by domain.",
      },
    ],
  },
  {
    title: "What customer support taught me",
    href: null,
    teaser: [
      {
        text: "From a user's report to the fix or the answer, and a help centre built from real questions.",
      },
    ],
  },
  {
    title: "How I work with AI, in practice",
    href: null,
    teaser: [
      {
        text: "I decide structure and trade-offs; AI implements; tests and CI verify. What that split means day to day, and where the mechanisms live.",
      },
    ],
  },
  {
    title: "Track decisions, not clicks",
    href: null,
    teaser: [
      {
        text: "A proposal, not built: name analytics events after the decision a person makes, not the click. The audit side exists; the scheme does not.",
      },
    ],
  },
];

/** Preferred stack (Leonardo, 12 Dec 2026), organised by category in
 * the spirit of a /uses page: complete within what is documented,
 * official marks shown monochrome, one dry line each. Architecture is
 * a declared interest, not a tool: it carries a marginal glyph instead
 * of a brand mark and no external link. No hardware or apps categories
 * — those would be invented. */
export const STACK_INTRO =
  "What I reach for first, by task. The full inventory is underneath.";

export type StackTool = {
  name: string;
  logo?: string;
  href?: string;
  line: string;
};

export const STACK: { category: string; tools: StackTool[] }[] = [
  {
    category: "Build",
    tools: [
      {
        name: "TypeScript",
        logo: "/stack/typescript.png",
        href: "https://www.typescriptlang.org",
        line: "The language the code here is written in.",
      },
      {
        name: "React",
        logo: "/stack/react.svg",
        href: "https://react.dev",
        line: "Product interfaces at Plannix and on this site.",
      },
      {
        name: "TanStack Start",
        logo: "/stack/tanstack.svg",
        href: "https://tanstack.com/start",
        line: "My default for my own projects — this site included.",
      },
    ],
  },
  {
    category: "Architecture",
    tools: [
      {
        name: "Modular monolith · DDD · CQRS · Event\u2011driven",
        line: "Domain boundaries first, events between modules, one deployable until splitting earns its keep.",
      },
    ],
  },
  {
    category: "Backend & infra",
    tools: [
      {
        name: "Hono",
        logo: "/stack/hono.svg",
        href: "https://hono.dev",
        line: "My backend library for API routing and middleware.",
      },
      {
        name: "SST",
        logo: "/stack/sst.svg",
        href: "https://sst.dev",
        line: "Cloud infrastructure written as TypeScript.",
      },
      {
        name: "AWS",
        logo: "/stack/aws.png",
        href: "https://aws.amazon.com",
        line: "Lambda, EventBridge, SQS, DynamoDB — event\u2011driven in production.",
      },
      {
        name: "Upstash Redis",
        logo: "/stack/upstash.png",
        href: "https://upstash.com",
        line: "Cache behind Cinema Milano, refreshed on a schedule.",
      },
      {
        name: "Vercel",
        logo: "/stack/vercel.svg",
        href: "https://vercel.com",
        line: "Where Cinema Milano ships, a preview per push.",
      },
    ],
  },
  {
    category: "Payments & integrations",
    tools: [
      {
        name: "Stripe",
        logo: "/stack/stripe.svg",
        href: "https://stripe.com",
        line: "Payments and subscriptions, through webhooks.",
      },
      {
        name: "Salt Edge",
        logo: "/stack/saltedge.png",
        href: "https://www.saltedge.com",
        line: "Open-banking connections to banks.",
      },
      {
        name: "GoCardless",
        logo: "/stack/gocardless.svg",
        href: "https://gocardless.com",
        line: "Bank account data through open banking.",
      },
      {
        name: "Flanks",
        logo: "/stack/flanks.png",
        href: "https://www.flanks.io",
        line: "Aggregation of investment accounts.",
      },
      {
        name: "ActiveCampaign",
        logo: "/stack/activecampaign.webp",
        href: "https://www.activecampaign.com",
        line: "Lifecycle email and automations.",
      },
      {
        name: "Airtable",
        logo: "/stack/airtable.svg",
        href: "https://www.airtable.com",
        line: "Tables the team edits without a deploy.",
      },
      {
        name: "Cal.com",
        logo: "/stack/calcom.svg",
        href: "https://cal.com",
        line: "Call booking.",
      },
      {
        name: "Zapier",
        logo: "/stack/zapier.svg",
        href: "https://zapier.com",
        line: "Glue between tools, without code.",
      },
      {
        name: "Slack",
        logo: "/stack/slack.png",
        href: "https://slack.com",
        line: "Alerts and team messages.",
      },
    ],
  },
  {
    category: "Testing & tools",
    tools: [
      {
        name: "Vitest",
        logo: "/stack/vitest.svg",
        href: "https://vitest.dev",
        line: "Fast tests close to the code.",
      },
      {
        name: "Playwright",
        logo: "/stack/playwright.svg",
        href: "https://playwright.dev",
        line: "Browser tests for the flows, kept few.",
      },
      {
        name: "Storybook",
        logo: "/stack/storybook.svg",
        href: "https://storybook.js.org",
        line: "Components in isolation, the states that matter, on record.",
      },
      {
        name: "Bruno",
        logo: "/stack/bruno.png",
        href: "https://www.usebruno.com",
        line: "API regression where the test diamond is widest.",
      },
      {
        name: "Oxlint + Oxfmt",
        logo: "/stack/oxc.svg",
        line: "Migrated from Biome for speed.",
      },
      {
        name: "Turborepo",
        logo: "/stack/turborepo.png",
        href: "https://turbo.build",
        line: "Monorepo tasks cached; CI reruns only what changed.",
      },
      {
        name: "GitHub Actions",
        logo: "/stack/githubactions.svg",
        href: "https://github.com/features/actions",
        line: "CI runs the checks on every push.",
      },
    ],
  },
  {
    category: "Product & observability",
    tools: [
      {
        name: "Sentry",
        logo: "/stack/sentry.png",
        href: "https://sentry.io",
        line: "Errors from production, tracked.",
      },
      {
        name: "PostHog",
        logo: "/stack/posthog.svg",
        href: "https://posthog.com",
        line: "A proposal, not built: events named after decisions, not clicks.",
      },
      {
        name: "Intercom",
        logo: "/stack/intercom.svg",
        href: "https://www.intercom.com",
        line: "Customer support at Plannix; the questions feed the product.",
      },
    ],
  },
  {
    category: "Working with AI",
    tools: [
      {
        name: "Claude Code",
        logo: "/stack/claude.svg",
        href: "https://claude.ai/code",
        line: "Agents implement; I decide; tests verify.",
      },
      {
        name: "GitHub",
        logo: "/stack/github.svg",
        href: "https://github.com/leobo96",
        line: "Code, reviews and the agent plugins live here.",
      },
    ],
  },
  {
    category: "Product & delivery",
    tools: [
      {
        name: "Linear",
        logo: "/stack/linear.svg",
        href: "https://linear.app",
        line: "Project management — backlog, cycles, shipping.",
      },
      {
        name: "OKR",
        line: "Objectives and key results — strategy into execution.",
      },
    ],
  },
];

/** The rest of the inventory under the favourites: what is still in
 * use, compact by design, and text-only throughout (round-3 review:
 * half the rows had no clean mark, so marks read as missing; the
 * favourites above carry the marks, the inventory is a plain list).
 * Nothing here duplicates a favourite;
 * retired tools (Jest, Cypress) and the obvious (responsive,
 * mobile-first) are gone — Leonardo, 12 Dec 2026. */
export const STACK_INVENTORY = [
  {
    category: "Frontend",
    tools: [
      { name: "Next.js" },
      { name: "TanStack Query" },
      { name: "React Hook Form" },
      { name: "Zod" },
      { name: "Tailwind" },
      { name: "D3.js" },
    ],
  },
  {
    category: "Backend",
    tools: [
      { name: "Node.js" },
      { name: "REST APIs" },
      { name: "Repository pattern" },
      { name: "Event sourcing" },
      { name: "AWS CDK" },
    ],
  },
  {
    category: "Testing & CI/CD",
    tools: [
      { name: "React Testing Library" },
      { name: "knip" },
      { name: "pnpm" },
    ],
  },
  {
    category: "Observability",
    tools: [
      { name: "OpenTelemetry" },
      { name: "LaunchDarkly" },
      { name: "Mixpanel" },
    ],
  },
  {
    category: "AI",
    tools: [{ name: "Anthropic SDK" }],
  },
  {
    category: "Side projects",
    tools: [
      { name: "NestJS" },
      { name: "TypeORM" },
      { name: "Supabase / Postgres" },
      { name: "tRPC" },
      { name: "Remotion" },
    ],
  },
] as const;

/**
 * Letture is a section again (Leonardo, 12 Dec 2026): books he likes
 * or recommends, listed here — not a list of external links. Each row
 * shows only what is known, in one primary/secondary shape: the
 * Wallace row is the English edition of the book he named (in Italian,
 * "Un antidoto contro la solitudine", 24 Dec 2026). No reviews, no ratings, no invented opinions.
 */
export const LETTURE = {
  // "Nothing to click" (review94): the dotted leader reads like a
  // table of contents, so the intro declares the rows are not
  // links — Letture stays internal, no external routes.
  intro:
    "Books I like, or would hand to someone. No reviews, no ratings, nothing to click.",
  books: [
    {
      primary: "Conversations with David Foster Wallace",
      secondary: "ed. Stephen J. Burn",
      line: null,
    },
    { primary: "Oriente Occidente", secondary: "Federico Rampini", line: null },
    { primary: "4 3 2 1", secondary: "Paul Auster", line: null },
    { primary: "The New York Trilogy", secondary: "Paul Auster", line: null },
    { primary: "Psicotrappole", secondary: "Giorgio Nardone", line: null },
    { primary: "Big Gods", secondary: "Ara Norenzayan", line: null },
    { primary: "Friends", secondary: "Robin Dunbar", line: null },
    { primary: "The Moustache", secondary: "Emmanuel Carrère", line: null },
    {
      primary: "The Unbearable Lightness of Being",
      secondary: "Milan Kundera",
      line: null,
    },
    {
      primary: "I Am Alive and You Are Dead",
      secondary: "Emmanuel Carrère",
      line: null,
    },
    {
      primary: "Refactoring",
      secondary: "Martin Fowler",
      line: null,
    },
    {
      primary: "Clean Craftsmanship",
      secondary: "Robert C. Martin",
      line: null,
    },
    { primary: "Foundation", secondary: "Isaac Asimov", line: null },
  ],
} as const;

/** The home's main story: how one request runs through 96 Toolkit, in the
 * wiki's own wording. */
export const TOOLKIT = {
  lede: "My working method, written down as agent plugins: skills, agents and parallel reviewers, each working to a brief-to-report contract.",
  title: "96 Toolkit",
  steps: [
    {
      title: "You ask in your own words",
      body: "The request is sized and sent to the right role.",
    },
    {
      title: "A skill says how",
      body: "The method is written down once and reused in every repo.",
    },
    {
      title: "A second agent checks",
      body: "Builders never grade their own work.",
    },
    {
      title: "You get a report",
      body: "What changed, what was verified, what was not.",
    },
  ],
  /* A feature shipped at Plannix. The repo is private: no link, no numbers,
   * no internal names. */
  session: {
    title: "Build a feature",
    source: "At Plannix",
    lines: [
      {
        step: "01",
        who: "you",
        text: "Warn customers before their bank connection expires",
      },
      { step: "01", who: "route", text: "a new feature: spec and plan first" },
      {
        step: "02",
        who: "skill",
        text: "backend rules: one alert per threshold, never twice",
      },
      {
        step: "03",
        who: "check",
        text: "an independent reviewer reads the whole branch",
      },
      {
        step: "03",
        who: "fix",
        text: "findings resolved or decided, tests pass",
      },
      {
        step: "04",
        who: "report",
        text: "merged, with what was not verified listed",
      },
    ],
  },
  links: [
    { label: "Read the wiki", href: "https://96-toolkit.vercel.app" },
    {
      label: "Source on GitHub",
      href: "https://github.com/leobo96/96-toolkit",
    },
  ],
};

export const FOOTER = {
  // Colophon only: the hero already said the name and the title, and
  // "notes, late" travels with the LB signature itself (hero and
  // footer slab) — never as a colophon fragment (review-90).
  colophon: "Set in Newsreader and system mono.",
};
