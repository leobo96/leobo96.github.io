/* ------------------------------------------------------------------ */
/*  Site copy — single source of truth (POJO)                         */
/* ------------------------------------------------------------------ */

export interface CopyLink {
  href: string;
  label: string;
  num?: string;
}

export interface CopyTag {
  label: string;
  href: string;
}

export interface CopyProject {
  title: string;
  href: string;
  codeHref?: string;
  label: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  description: string;
  tags?: CopyTag[];
}

export interface CopyNote {
  title: string;
  teaser: string;
}

export interface CopyStackItem {
  name: string;
  href?: string;
  line?: string;
  description?: string;
}

export interface CopyInventoryRow {
  category: string;
  tools: string[];
}

export interface CopyBook {
  title: string;
  author?: string;
  note?: string;
}

export interface CopyLettureArea {
  area: string;
  books: CopyBook[];
}

export interface CopyHero {
  mark: string;
  markLate: string;
  name: string;
  title: string;
  lead: string;
}

export interface CopyAbout {
  sectionNum: string;
  sectionTitle: string;
  professionLines: string[];
  personalLines: string[];
  external: CopyLink[];
}

export interface CopyProjects {
  sectionNum: string;
  sectionTitle: string;
  product: CopyProject[];
  side: CopyProject[];
  ai: CopyStackItem[];
}

export interface CopyStack {
  sectionNum: string;
  sectionTitle: string;
  intro: string;
  hideLabel: string;
  buildLabel: string;
  architectureLabel: string;
  backendLabel: string;
  testingLabel: string;
  productLabel: string;
  aiLabel: string;
  hideButton: string;
  items: {
    buildCore: CopyStackItem[];
    architectureDevEx: CopyStackItem[];
    backendInfra: CopyStackItem[];
    testingTools: CopyStackItem[];
    observabilityProduct: CopyStackItem[];
    workingWithAI: CopyStackItem[];
  };
  inventory: CopyInventoryRow[];
}

export interface CopyLetture {
  sectionNum: string;
  sectionTitle: string;
  intro: string;
  placeholder: string;
  areas: CopyLettureArea[];
}

export interface CopyFooter {
  copy: string;
  milanLabel: string;
  external: CopyLink[];
}

export interface CopyRail {
  navLinks: CopyLink[];
  external: CopyLink[];
  expandLabel: string;
  foldLabel: string;
  lightLabel: string;
  elsewhereLabel: string;
  notPublished: string;
  noteLabel: string;
  sep: string;
}

export interface CopyApp {
  skipToContent: string;
}

export interface Copy {
  app: CopyApp;
  hero: CopyHero;
  about: CopyAbout;
  projects: CopyProjects;
  notes: CopyNote[];
  stack: CopyStack;
  letture: CopyLetture;
  footer: CopyFooter;
  rail: CopyRail;
}

export const copy: Copy = {
  app: {
    skipToContent: "Skip to content",
  },

  hero: {
    mark: "LB",
    markLate: "notes, late",
    name: "Leonardo Bonaventura",
    title: "Product Engineer, AI-first · TypeScript, React, AWS",
    lead: "Full-stack product work in fintech at Plannix.",
  },

  about: {
    sectionNum: "02",
    sectionTitle: "About",
    professionLines: [
      "I'm a Product Engineer with a particular passion for software architecture and developer experience.",
      "A BSc in Psychological Science, then an MSc in Communication Theory and Technology at Milano-Bicocca, and a certificate in product management. Moneyfarm before Plannix, where I work on fintech product now. The Plannix work itself is below.",
    ],
    personalLines: ["Travel, read, take notes late."],
    external: [
      {
        href: "https://www.linkedin.com/in/leonardobonaventura/",
        label: "LinkedIn",
      },
      { href: "https://github.com/leobo96", label: "GitHub" },
      {
        href: "https://www.instagram.com/leobo96/",
        label: "Instagram @leobo96",
      },
    ],
  },

  projects: {
    sectionNum: "03",
    sectionTitle: "Projects",
    product: [
      {
        title: "Plannix",
        href: "#",
        label: "PRODUCT ENGINEER · FINTECH · CURRENT ROLE",
        description:
          "Financial-planning product, full-stack — Hono and event-driven backends on AWS, plus the Claude Code workflow I set up for the team.",
      },
    ],
    side: [
      {
        title: "Cinema Milano oggi",
        href: "https://cinema-milano-six.vercel.app",
        codeHref: "https://github.com/leobo96/cinema-milano",
        label: "SIDE PROJECT · LIVE",
        image: "/assets/cinema-milano.webp",
        imageAlt:
          "Cinema Milano oggi: today's films with showtimes and cinemas",
        imageCaption: "Today, by film.",
        description:
          "Today's showtimes for Milan's independent cinemas, readable by film or by cinema. No ticketing.",
        tags: [
          { label: "A poster", href: "#" },
          { label: "Code", href: "https://github.com/leobo96/cinema-milano" },
        ],
      },
    ],
    ai: [
      {
        name: "leo-cto",
        description:
          "The orchestrator: sizes each change, routes and briefs the roles, coordinates review.",
      },
      {
        name: "leo-product",
        description:
          "The product team as agents: PM, design and engineering roles, each with a parallel reviewer.",
      },
      {
        name: "leo-visual",
        description:
          "Visual foundations, colour and typography rules, web and slide design — judged by a parallel reviewer.",
      },
      {
        name: "leo-dev-ex",
        description:
          "Developer experience for agents and codebase: rules into enforcement, declutter, analytics audits.",
      },
      {
        name: "leo-qa",
        description:
          "Independent verification: test architecture, suite audits by what each test protects, sign-off gate.",
      },
      {
        name: "leo-guardians",
        description:
          "Guard hooks and lint rules that stop risky commands before they run — force-push, prod, lockfiles.",
      },
      {
        name: "leo-librari",
        description:
          "Docs governance: raw sources as truth, a curated wiki built from them one approved page at a time.",
      },
      {
        name: "leo-copywriter",
        description:
          "Personal copy as a builder/reviewer split: drafts from a claim ledger, reviewed in a fresh context.",
      },
    ],
  },

  notes: [
    {
      title: "Consolidating Lambda into Hono at Plannix",
      teaser:
        "My proposal; we moved many Lambda functions into a few well-organised Hono apps, domain by domain. Deploys got faster and safer.",
    },
    {
      title: "What customer support taught me",
      teaser:
        "From a user&#8217;s report to the fix or the answer, and a help centre built from real questions.",
    },
    {
      title: "How I work with AI, in practice",
      teaser:
        "I decide structure and trade-offs; AI implements; tests and CI verify. What that split means day to day, and where the mechanisms live.",
    },
    {
      title: "Track decisions, not clicks",
      teaser:
        "A proposal, not built: name analytics events after the decision a person makes, not the click. The audit side exists; the scheme does not.",
    },
  ],

  stack: {
    sectionNum: "05",
    sectionTitle: "Stack",
    intro:
      "What I reach for first, by job. The full inventory is folded underneath.",
    hideLabel: "The rest of the inventory",
    buildLabel: "Build",
    architectureLabel: "Architecture",
    backendLabel: "Backend & Infra",
    testingLabel: "Testing & Tools",
    productLabel: "Product & Observe",
    aiLabel: "Working with AI",
    hideButton: "HIDE",
    items: {
      buildCore: [
        {
          name: "TypeScript",
          href: "https://www.typescriptlang.org",
          line: "The language everything here is written in.",
        },
        {
          name: "React",
          href: "https://react.dev",
          line: "Components for product interfaces.",
        },
        {
          name: "TanStack Start",
          href: "https://tanstack.com/start",
          line: "My default for my own projects — this site included.",
        },
      ],
      architectureDevEx: [
        {
          name: "Hono",
          href: "https://hono.dev",
          line: "A few well-organised apps instead of many Lambdas.",
        },
        {
          name: "SST",
          href: "https://sst.dev",
          line: "AWS infrastructure, defined in code.",
        },
        {
          name: "AWS",
          href: "https://aws.amazon.com",
          line: "Where the backend runs: Lambda, event-driven.",
        },
        {
          name: "Upstash Redis",
          href: "https://upstash.com",
          line: "Redis for caching and state — fast, serverless, reliable.",
        },
      ],
      backendInfra: [
        {
          name: "Node.js",
          href: "https://nodejs.org",
          line: "Runtime for backend services.",
        },
        {
          name: "Next.js",
          href: "https://nextjs.org",
          line: "Full-stack React framework.",
        },
        {
          name: "TypeORM",
          href: "https://typeorm.io",
          line: "Data mapper ORM for TypeScript.",
        },
        {
          name: "tRPC",
          href: "https://trpc.io",
          line: "End-to-end typesafe APIs.",
        },
      ],
      testingTools: [
        {
          name: "Vitest",
          href: "https://vitest.dev",
          line: "Fast tests close to the code.",
        },
        {
          name: "Playwright",
          href: "https://playwright.dev",
          line: "Browser tests for the flows that matter.",
        },
        {
          name: "Storybook",
          href: "https://storybook.js.org",
          line: "Components in isolation, states included.",
        },
        {
          name: "Bruno",
          href: "https://www.usebruno.com",
          line: "API client for testing and documenting endpoints.",
        },
        {
          name: "Biome",
          href: "https://biomejs.dev",
          line: "Lint, format and type-check in one tool.",
        },
        {
          name: "Turborepo",
          href: "https://turborepo.com",
          line: "Monorepo build system for fast CI.",
        },
      ],
      observabilityProduct: [
        {
          name: "Sentry",
          href: "https://sentry.io",
          line: "Error tracking and observability in production.",
        },
        {
          name: "PostHog",
          href: "https://posthog.com",
          line: "Product analytics and feature flags.",
        },
        {
          name: "Intercom",
          href: "https://www.intercom.com",
          line: "Customer messaging and support platform.",
        },
      ],
      workingWithAI: [
        {
          name: "Claude Code",
          href: "https://claude.ai/code",
          line: "Agents implement; I decide; tests verify.",
        },
        {
          name: "GitHub",
          href: "https://github.com/leobo96",
          line: "Code, reviews and the agent plugins live here.",
        },
      ],
    },
    inventory: [
      {
        category: "Frontend",
        tools: ["Next.js", "TanStack Query", "Zod", "Tailwind", "D3.js"],
      },
      {
        category: "Backend",
        tools: [
          "Node.js",
          "REST APIs",
          "DDD",
          "CQRS",
          "Repository pattern",
          "Event-driven architecture",
        ],
      },
      {
        category: "AWS",
        tools: [
          "AWS Lambda",
          "AWS EventBridge",
          "AWS SQS",
          "AWS DynamoDB",
          "AWS CDK",
          "AWS S3",
          "AWS SSM",
        ],
      },
      {
        category: "Payments & integrations",
        tools: ["Stripe webhooks", "SaltEdge", "GoCardless"],
      },
      {
        category: "Testing & CI/CD",
        tools: [
          "React Testing Library",
          "Bruno",
          "GitHub Actions",
          "pnpm",
          "Turborepo",
          "Biome",
        ],
      },
      {
        category: "Observability",
        tools: ["OpenTelemetry", "Sentry", "PostHog", "Intercom"],
      },
      {
        category: "AI",
        tools: ["Anthropic SDK"],
      },
      {
        category: "Side projects",
        tools: [
          "NestJS",
          "TypeORM",
          "Supabase / Postgres",
          "tRPC",
          "Remotion",
          "Vercel",
        ],
      },
    ],
  },

  letture: {
    sectionNum: "06",
    sectionTitle: "Letture",
    intro:
      "Books I like, or would hand to someone. No reviews, no ratings, nothing to click.",
    placeholder: "Segnaposto: aggiungi la tua riga.",
    areas: [
      {
        area: "Narrativa",
        books: [
          {
            title: "Infinite Jest",
            author: "David Foster Wallace",
            note: "Segnaposto: aggiungi la tua riga.",
          },
        ],
      },
      {
        area: "Saggistica & Psicologia",
        books: [
          {
            title: "Oriente Occidente",
            author: "Mario Rampini",
            note: "Segnaposto: aggiungi la tua riga.",
          },
          {
            title: "La rivoluzione della compassione",
            note: "Segnaposto: aggiungi la tua riga.",
          },
        ],
      },
      {
        area: "Tech & Architettura",
        books: [
          {
            title: "Domain-Driven Design",
            author: "Eric Evans",
            note: "Segnaposto: aggiungi la tua riga.",
          },
        ],
      },
    ],
  },

  footer: {
    copy: "notes, late. Set in Newsreader.",
    milanLabel: "Milan",
    external: [
      {
        href: "https://www.linkedin.com/in/leonardobonaventura/",
        label: "LinkedIn",
      },
      { href: "https://github.com/leobo96", label: "GitHub" },
      {
        href: "https://www.instagram.com/leobo96/",
        label: "Instagram @leobo96",
      },
    ],
  },

  rail: {
    navLinks: [
      { href: "#home", label: "Home", num: "01" },
      { href: "#about", label: "About", num: "02" },
      { href: "#projects", label: "Projects", num: "03" },
      { href: "#notes", label: "Notes", num: "04" },
      { href: "#stack", label: "Stack", num: "05" },
      { href: "#letture", label: "Letture", num: "06" },
    ],
    external: [
      {
        href: "https://www.linkedin.com/in/leonardobonaventura/",
        label: "LinkedIn",
      },
      { href: "https://github.com/leobo96", label: "GitHub" },
      {
        href: "https://www.instagram.com/leobo96/",
        label: "Instagram @leobo96",
      },
    ],
    expandLabel: "Open rail",
    foldLabel: "Fold rail",
    lightLabel: "Light",
    elsewhereLabel: "Elsewhere",
    notPublished: "— not published yet",
    noteLabel: "Note",
    sep: " · ",
  },
};
