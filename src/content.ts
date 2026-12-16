/**
 * Site content — v4 copy decided 11 December 2026
 * (bozza-sito-v4-2026-12-11.md, brief-sito-contenuti.md).
 * Personal site, not a showcase: Home, About, Projects (product / AI),
 * Notes, Stack, Letture (restructured by Leonardo, 12 Dec 2026).
 * No CV numbers, no availability line, no public email.
 * Note entries are listed without links until their bodies are published.
 */

/* No nav numbers, no nav icons (adversarial review 12 Dec 2026):
   the label names the section, nothing decorates it. Letture stays in
   this list for the mobile bar and scroll-spy, but the desktop rail
   filters it out — Letture is an internal section, outside the sidebar
   (Leonardo, 12 Dec 2026). */
export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'notes', label: 'Notes' },
  { id: 'stack', label: 'Stack' },
  { id: 'letture', label: 'Letture' },
] as const

/** The LB signature (DESIGN.md, The LB Signature Rule): mark, magenta
 * rule, and the "notes, late" detail. One per screen: rail head on
 * desktop, hero frontispiece at ≤1024px where the rail is absent, footer. */
export const SIGNATURE = {
  mark: 'LB',
  note: 'notes, late',
} as const

export type NavId = (typeof NAV_ITEMS)[number]['id']

export const HOME = {
  name: 'Leonardo Bonaventura',
  /* Rendered as two nowrap segments joined by a middot separator
     span (review87): on a phone the segments stack and the
     separator goes with the break, so no middot dangles at a line
     end or starts a line; joined, the text is the exact job title.
     One hero line only: the former second line previewed Projects,
     which the page itself then repeats. */
  titleSegments: ['Product Engineer, AI-first', 'TypeScript, React, AWS'],
  lines: ['Full-stack product work in fintech at Plannix.'],
}

/* Contact routes live in the rail (Elsewhere) and the footer only;
   About no longer repeats them (adversarial review 12 Dec 2026). */
export const ABOUT = {
  paragraphs: [
    'I’m a Product Engineer with a particular passion for software architecture and developer experience.',
    'A BSc in Psychological Science, then an MSc in Communication Theory and Technology at Milano-Bicocca, and a certificate in product management. Moneyfarm before Plannix, where I work on fintech product now. The Plannix work itself is below.',
    'Travel, read, take notes late.',
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leonardobonaventura/' },
    { label: 'GitHub', href: 'https://github.com/leobo96' },
    { label: 'Instagram @leobo96', href: 'https://www.instagram.com/leobo96/' },
  ],
}

export type Segment = { text: string; href?: string }

export type Entry = {
  title: string
  /** Role line under the title, for a real but unlinked entry (the
      current job): it declares what the entry is without faking a
      link affordance. */
  meta?: string
  /** Real-material proof image (a listing poster, not a UI screenshot),
      shown inside the entry beside its text. */
  image?: { src: string; alt: string; caption: string; width: number; height: number }
  /** Product logo lockup in the entry head (Leonardo, 16 Dec 2026):
      an official mark, rendered grayscale like the Stack marks
      (DESIGN.md, The Monochrome Marks Rule) so brand colours never
      enter the palette. `wordmark` logos carry the name themselves
      and replace the title text; a plain mark sits before it.
      'asterisk' is the 96 Toolkit family sign: the serif name plus
      the magenta asterisk, the Marginalia level-2 lockup. */
  logo?:
    | { src: string; alt: string; width: number; height: number; wordmark?: boolean }
    | 'asterisk'
  href: string | null
  teaser: Segment[]
}

export type EntryGroup = {
  group: string
  /** One intro line under the group heading (segments, may link). */
  intro?: Segment[]
  /** Compact two-column rows instead of the full ledger. */
  compact?: boolean
  /** Full-ledger entry above the compact rows: the container the
      compact entries belong to (96 Toolkit above its plugins). */
  lead?: Entry
  entries: Entry[]
}

/**
 * Projects, separated from notes (Leonardo, 12 Dec 2026): product
 * projects first, then the AI project — 96 Toolkit, the marketplace
 * that contains the agent plugins, as the lead entry, with the main
 * plugins one compact entry each under their 96 names (restructured
 * 16 Dec 2026, when the leo-* plugins were renamed into the toolkit;
 * the single-skill entries they replaced stay absorbed by their
 * plugins — test-suite audit in 96 QA, analytics audit in 96 DevEx).
 * Compact rows keep eight plugins from outweighing the product side.
 * Each product entry heads with its logo lockup (16 Dec 2026).
 * The product side carries the current job as a real, unlinked entry
 * (role declared in its meta line, teaser from the CV: financial
 * planning, Hono/event-driven, team Claude Code workflow) beside
 * Cinema Milano — Plannix is not only a hero line (round-2 review).
 * Linked entries point at real artifacts only.
 */
export const PROJECT_GROUPS: EntryGroup[] = [
  {
    group: 'Product projects',
    entries: [
  {
    title: 'Plannix',
    logo: { src: '/plannix-logo.webp', alt: 'Plannix', width: 150, height: 35, wordmark: true },
    meta: 'Product Engineer · fintech, current role',
    href: null,
    teaser: [
      {
        text: 'Financial-planning product, full-stack — Hono and event-driven backends on AWS, plus the Claude Code workflow I set up for the team.',
      },
    ],
  },
  {
    title: 'Cinema Milano oggi',
    logo: { src: '/cinema-milano-logo.webp', alt: '', width: 30, height: 30 },
    // Meta mirrors Plannix's role line (review94): it names what
    // the entry is and, with the distributed text column, closes
    // the void that sat between teaser and Code beside the poster.
    meta: 'Side project · live',
    image: {
      /* One complete listing poster: the image is a poster, not a
         screenshot and it carries no showtime, so the caption says
         exactly that. The 184x276 source is displayed at 104px wide
         (92px on mobile), never upscaled (review-90; smaller plate
         review85 so it stops outweighing Plannix above it). */
      src: '/cinema-milano.webp',
      alt: 'A film poster from the Cinema Milano oggi listings',
      caption: 'A poster.',
      width: 104,
      height: 156,
    },
    href: 'https://cinema-milano-six.vercel.app',
    teaser: [
      {
        text: "Today's showtimes for Milan's independent cinemas, readable by film or by cinema. No ticketing. ",
      },
      { text: 'Code', href: 'https://github.com/leobo96/cinema-milano' },
      { text: '.' },
    ],
  },
    ],
  },
  {
    group: 'AI projects',
    compact: true,
    lead: {
      title: '96 Toolkit',
      logo: 'asterisk',
      meta: 'Agent toolkit · marketplace',
      href: 'https://github.com/leobo96/leo-agent-plugins',
      teaser: [
        {
          text: 'My working method, written down as one marketplace of agent plugins: skills, agents and parallel reviewers, each working to a brief-to-report contract. Install what you need — ',
        },
        { text: 'Wiki', href: 'https://leobo96.github.io/leo-agent-plugins/' },
        { text: '. The main pieces:' },
      ],
    },
    entries: [
      {
        title: '96 Management',
        href: 'https://github.com/leobo96/leo-agent-plugins/tree/main/plugins/management',
        teaser: [{ text: 'The orchestrator: sizes each change, routes and briefs the roles, coordinates review.' }],
      },
      {
        title: '96 Product',
        href: 'https://github.com/leobo96/leo-agent-plugins/tree/main/plugins/product',
        teaser: [{ text: 'The product team as agents: PM, design and engineering roles, each with a parallel reviewer.' }],
      },
      {
        title: '96 Visual',
        href: 'https://github.com/leobo96/leo-agent-plugins/tree/main/plugins/visual',
        teaser: [{ text: 'Visual foundations, colour and typography rules, web and slide design — judged by a parallel reviewer.' }],
      },
      {
        title: '96 DevEx',
        href: 'https://github.com/leobo96/leo-agent-plugins/tree/main/plugins/dev-ex',
        teaser: [{ text: 'Developer experience for agents and codebase: rules into enforcement, declutter, analytics audits.' }],
      },
      {
        title: '96 QA',
        href: 'https://github.com/leobo96/leo-agent-plugins/tree/main/plugins/qa',
        teaser: [{ text: 'Independent verification: test architecture, suite audits by what each test protects, sign-off gate.' }],
      },
      {
        title: '96 Guard',
        href: 'https://github.com/leobo96/leo-agent-plugins/tree/main/plugins/guard',
        teaser: [{ text: 'Guard hooks and lint rules that stop risky commands before they run — force-push, prod, lockfiles.' }],
      },
      {
        title: '96 Documentation',
        href: 'https://github.com/leobo96/leo-agent-plugins/tree/main/plugins/documentation',
        teaser: [{ text: 'Docs governance: raw sources as truth, a curated wiki built from them one approved page at a time.' }],
      },
      {
        title: '96 Copywriting',
        href: 'https://github.com/leobo96/leo-agent-plugins/tree/main/plugins/copywriting',
        teaser: [{ text: 'Personal copy as a builder/reviewer split: drafts from a claim ledger, reviewed in a fresh context.' }],
      },
    ],
  },
]

/** Notes intro declares the draft state once, for the whole section;
    entries carry no per-entry label or number (adversarial review). */
export const NOTES_INTRO =
  'Working notes, in draft — titles and teasers for now.'

/** Notes: listed with teasers, unlinked until their bodies exist. */
export const NOTES: Entry[] = [
  {
    title: 'Consolidating Lambda into Hono at Plannix',
    href: null,
    teaser: [
      {
        text: 'My proposal; we moved many Lambda functions into a few well-organised Hono apps, domain by domain. Deploys got faster and safer.',
      },
    ],
  },
  {
    title: 'What customer support taught me',
    href: null,
    teaser: [
      {
        text: "From a user's report to the fix or the answer, and a help centre built from real questions.",
      },
    ],
  },
  {
    title: 'How I work with AI, in practice',
    href: null,
    teaser: [
      {
        text: 'I decide structure and trade-offs; AI implements; tests and CI verify. What that split means day to day, and where the mechanisms live.',
      },
    ],
  },
  {
    title: 'Track decisions, not clicks',
    href: null,
    teaser: [
      {
        text: 'A proposal, not built: name analytics events after the decision a person makes, not the click. The audit side exists; the scheme does not.',
      },
    ],
  },
]

/** Preferred stack (Leonardo, 12 Dec 2026), organised by category in
 * the spirit of a /uses page: complete within what is documented,
 * official marks shown monochrome, one dry line each. Architecture is
 * a declared interest, not a tool: it carries a marginal glyph instead
 * of a brand mark and no external link. No hardware or apps categories
 * — those would be invented. */
export const STACK_INTRO =
  'What I reach for first, by job. The full inventory is underneath.'

export type StackTool = {
  name: string
  logo?: string
  href?: string
  line: string
}

export const STACK: { category: string; tools: StackTool[] }[] = [
  {
    category: 'Build',
    tools: [
      { name: 'TypeScript', logo: '/stack/typescript.png', href: 'https://www.typescriptlang.org', line: 'The language everything here is written in.' },
      { name: 'React', logo: '/stack/react.svg', href: 'https://react.dev', line: 'Components for product interfaces.' },
      { name: 'TanStack Start', logo: '/stack/tanstack.svg', href: 'https://tanstack.com/start', line: 'My default for my own projects — this site included.' },
    ],
  },
  {
    category: 'Architecture',
    tools: [
      {
        name: 'Modular monolith · DDD · CQRS · Event\u2011driven',
        line: 'A strong interest, not a fashion: domain boundaries first, events between modules, one deployable until splitting earns its keep.',
      },
    ],
  },
  {
    category: 'Backend & infra',
    tools: [
      { name: 'Hono', logo: '/stack/hono.svg', href: 'https://hono.dev', line: 'A few well\u2011organised apps instead of many Lambdas.' },
      { name: 'SST', logo: '/stack/sst.svg', href: 'https://sst.dev', line: 'AWS infrastructure, defined in code.' },
      { name: 'AWS', logo: '/stack/aws.png', href: 'https://aws.amazon.com', line: 'Lambda, EventBridge, SQS, DynamoDB — event\u2011driven in production.' },
      { name: 'Redis', logo: '/stack/upstash.png', href: 'https://upstash.com', line: 'Upstash cache behind Cinema Milano, refreshed on a schedule.' },
    ],
  },
  {
    category: 'Testing & tools',
    tools: [
      { name: 'Vitest', logo: '/stack/vitest.svg', href: 'https://vitest.dev', line: 'Fast tests close to the code — the wide base of the diamond.' },
      { name: 'Playwright', logo: '/stack/playwright.svg', href: 'https://playwright.dev', line: 'Browser tests for the flows that matter, kept few.' },
      { name: 'Storybook', logo: '/stack/storybook.svg', href: 'https://storybook.js.org', line: 'Components in isolation, every state on record.' },
      { name: 'Bruno', logo: '/stack/bruno.png', href: 'https://www.usebruno.com', line: 'API regression where the test diamond is widest.' },
      { name: 'Oxlint + Oxfmt', logo: '/stack/oxc.svg', line: 'Migrated from Biome: lint and format fast enough to stay in the loop. Dev-ex is a feature.' },
      { name: 'Turborepo', logo: '/stack/turborepo.png', href: 'https://turbo.build', line: 'Monorepo tasks cached; CI reruns only what changed.' },
    ],
  },
  {
    category: 'Product & observe',
    tools: [
      { name: 'Sentry', logo: '/stack/sentry.png', href: 'https://sentry.io', line: 'Errors with enough context to act on.' },
      { name: 'PostHog', logo: '/stack/posthog.svg', href: 'https://posthog.com', line: 'Product analytics tied to decisions, not clicks.' },
      { name: 'Intercom', logo: '/stack/intercom.svg', href: 'https://www.intercom.com', line: 'Customer support where real questions arrive — and teach the product.' },
    ],
  },
  {
    category: 'Working with AI',
    tools: [
      { name: 'Claude Code', logo: '/stack/claude.svg', href: 'https://claude.ai/code', line: 'Agents implement; I decide; tests verify.' },
      { name: 'GitHub', logo: '/stack/github.svg', href: 'https://github.com/leobo96', line: 'Code, reviews and the agent plugins live here.' },
    ],
  },
]

/** The rest of the inventory under the favourites: what is still in
 * use, compact by design, and text-only throughout (round-3 review:
 * half the rows had no clean mark, so marks read as missing; the
 * favourites above carry the marks, the inventory is a plain list).
 * Nothing here duplicates a favourite;
 * retired tools (Jest, Cypress) and the obvious (responsive,
 * mobile-first) are gone — Leonardo, 12 Dec 2026. */
export const STACK_INVENTORY = [
  {
    category: 'Frontend',
    tools: [
      { name: 'Next.js' },
      { name: 'TanStack Query' },
      { name: 'React Hook Form' },
      { name: 'Zod' },
      { name: 'Tailwind' },
      { name: 'D3.js' },
    ],
  },
  {
    category: 'Backend',
    tools: [
      { name: 'Node.js' },
      { name: 'REST APIs' },
      { name: 'Repository pattern' },
      { name: 'Event sourcing' },
    ],
  },
  {
    category: 'AWS',
    tools: [
      { name: 'Lambda' },
      { name: 'EventBridge' },
      { name: 'SQS' },
      { name: 'DynamoDB' },
      { name: 'CDK' },
    ],
  },
  {
    category: 'Payments & integrations',
    tools: [
      { name: 'Stripe webhooks' },
      { name: 'SaltEdge' },
      { name: 'GoCardless' },
    ],
  },
  {
    category: 'Testing & CI/CD',
    tools: [
      { name: 'React Testing Library' },
      { name: 'GitHub Actions' },
      { name: 'pnpm' },
    ],
  },
  {
    category: 'Observability',
    tools: [
      { name: 'OpenTelemetry' },
      { name: 'LaunchDarkly' },
    ],
  },
  {
    category: 'AI',
    tools: [
      { name: 'Anthropic SDK' },
    ],
  },
  {
    category: 'Side projects',
    tools: [
      { name: 'NestJS' },
      { name: 'TypeORM' },
      { name: 'Supabase / Postgres' },
      { name: 'tRPC' },
      { name: 'Remotion' },
      { name: 'Vercel' },
    ],
  },
] as const

/**
 * Letture is a section again (Leonardo, 12 Dec 2026): books he likes
 * or recommends, listed here — not a list of external links. Each row
 * shows only what is known, in one primary/secondary shape: the
 * Wallace title is not in any existing content, so the author is the
 * primary and the margin carries the known fact (the pinned book
 * post) instead of a placeholder; the compassione author is likewise unnamed in the
 * sources, so its margin carries the known fact (the Praga e-reader
 * book). No reviews, no ratings, no invented opinions.
 */
export const LETTURE = {
  // "Nothing to click" (review94): the dotted leader reads like a
  // table of contents, so the intro declares the rows are not
  // links — Letture stays internal, no external routes.
  intro: 'Books I like, or would hand to someone. No reviews, no ratings, nothing to click.',
  books: [
    { primary: 'David Foster Wallace', secondary: 'pinned on Instagram', line: null },
    { primary: 'Oriente Occidente', secondary: 'Federico Rampini', line: null },
    { primary: 'La rivoluzione della compassione', secondary: 'on the e-reader, Praga', line: null },
  ],
} as const

export const FOOTER = {
  // Colophon only: the hero already said the name and the title, and
  // "notes, late" travels with the LB signature itself (rail, hero,
  // footer slab) — never as a colophon fragment (review-90).
  colophon: 'Set in Newsreader.',
}
