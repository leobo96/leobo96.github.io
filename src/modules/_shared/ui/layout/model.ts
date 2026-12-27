/**
 * Site content: English here, Italian in `it.ts`. Minimal copy (26 Dec 2026):
 * a headline and at most one line per section, long lists as cards.
 * No CV numbers, no availability line, no public email.
 * Note entries are listed without links until their bodies are published.
 */
import type { Locale } from "#/modules/_shared/lib/locale";
import type { GlyphName } from "#/modules/_shared/ui/icons/Glyph";
import { IT, type Copy } from "./it";

type T = (copy: Copy) => string;

export type NavId =
  | "home"
  | "about"
  | "toolkit"
  | "projects"
  | "notes"
  | "stack"
  | "letture";

/* No nav numbers, no nav icons: the label names the section. */
const nav = (t: T): { id: NavId; label: string }[] => [
  { id: "home", label: t("Home") },
  { id: "about", label: t("About") },
  { id: "toolkit", label: t("Toolkit") },
  { id: "projects", label: t("Projects") },
  { id: "notes", label: t("Notes") },
  { id: "stack", label: t("Stack") },
  { id: "letture", label: t("Reading") },
];

/** Contact routes: masthead, rail, menu and footer. */
export const PROFILE_LINKS: {
  label: string;
  href: string;
  glyph: GlyphName;
}[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/leonardobonaventura/",
    glyph: "linkedin",
  },
  { label: "GitHub", href: "https://github.com/leobo96", glyph: "github" },
  {
    label: "Instagram @leobo96",
    href: "https://www.instagram.com/leobo96/",
    glyph: "instagram",
  },
];

/** Every word the shell says (header, rail, menu, analytics notice). */
const shell = (t: T) => ({
  labels: {
    skip: t("Skip to main content"),
    sections: t("Sections"),
    elsewhere: t("Elsewhere"),
    menu: t("Menu"),
    closeMenu: t("Close menu"),
    themeRow: t("Theme"),
    languageRow: t("Language"),
    light: t("Light"),
    dark: t("Dark"),
    darkMode: t("Dark mode"),
    city: t("Milan"),
  },
  railLabels: {
    aside: t("Sidebar"),
    collapse: t("Collapse"),
    expand: t("Expand"),
    collapseLong: t("Collapse sidebar"),
    expandLong: t("Expand sidebar"),
    more: t("More"),
    moreLong: t("Show more in sidebar"),
  },
  language: t("Language: English"),
  notice: t("We use cookie-free analytics to understand page traffic."),
  accept: t("Accept"),
});

/**
 * The masthead. The title is two nowrap segments joined by a middot: on a
 * phone they stack and the middot goes.
 */
const home = (t: T) => ({
  note: t("notes, late"),
  name: "Leonardo Bonaventura",
  titleSegments: ["Product Engineer, AI-first", "TypeScript, React, AWS"],
  line: t(
    "Product work in fintech at Plannix; Cinema Milano oggi on the side.",
  ),
  profiles: t("Profiles"),
});

const about = (t: T) => ({
  heading: t("About"),
  intro: t(
    "I work mostly on software architecture and developer experience, and I travel, read and take notes late.",
  ),
  studies: [
    {
      title: t("Psychological Science"),
      meta: t("BSc"),
      glyph: "brain" as const,
    },
    {
      title: t("Communication Theory and Technology"),
      meta: t("MSc, Milano-Bicocca"),
      glyph: "broadcast" as const,
    },
    {
      title: t("Product management"),
      meta: t("certificate"),
      glyph: "certificate" as const,
    },
    {
      title: t("Domain-Driven Design made simple"),
      meta: t("certificate · Avanscoperta"),
      glyph: "seal-check" as const,
    },
  ],
});

/* A feature shipped at Plannix. The repo is private: no link, no numbers,
 * no internal names. */
const toolkit = (t: T) => ({
  title: "96 Toolkit",
  lede: t(
    "96 Toolkit is my set of agent plugins, shown here on one real feature.",
  ),
  session: {
    title: t("Build a feature"),
    source: t("At Plannix"),
    request: {
      who: t("you"),
      text: t("Warn customers before their bank connection expires"),
    },
    steps: [
      { who: t("route"), text: t("a new feature: spec and plan first") },
      {
        who: t("skill"),
        text: t("backend rules: one alert per threshold, never twice"),
      },
      {
        who: t("check"),
        text: t("an independent reviewer reads the whole branch"),
      },
      { who: t("fix"), text: t("findings resolved or decided, tests pass") },
    ],
    report: {
      who: t("report"),
      text: t("merged, with what was not verified listed"),
    },
  },
});

export type Project = {
  title: string;
  href: string;
  logo: string;
  /** The 96* family mark keeps its palette colours in light; other logos go
   * grey. */
  colour?: boolean;
  /** Lift on the dark page, as the dark boards draw each tile. */
  darkBrightness: number;
  line: string;
  links?: { label: string; href: string; external: boolean }[];
};

const projects = (t: T): { heading: string; entries: Project[] } => ({
  heading: t("Projects"),
  entries: [
    {
      title: "Plannix",
      href: "https://plannix.co",
      logo: "/plannix-tile.webp",
      darkBrightness: 1.7,
      line: t(
        "Product Engineer · fintech. Hono and event-driven AWS backends, and the Claude Code workflow I set up.",
      ),
    },
    {
      title: "96 Toolkit",
      href: "https://96-toolkit.vercel.app",
      logo: "/96-toolkit-logo.svg",
      colour: true,
      darkBrightness: 1.8,
      line: t("My working method, as agent plugins."),
      links: [
        {
          label: t("Read the wiki"),
          href: "https://96-toolkit.vercel.app",
          external: true,
        },
        {
          label: t("Source"),
          href: "https://github.com/leobo96/96-toolkit",
          external: true,
        },
      ],
    },
    {
      title: "Cinema Milano oggi",
      href: "https://cinema-milano-six.vercel.app",
      logo: "/cinema-tile.webp",
      darkBrightness: 1.05,
      line: t("Milan cinema showtimes · live"),
      links: [
        {
          label: t("Cinema Milano source"),
          href: "https://github.com/leobo96/cinema-milano",
          external: true,
        },
      ],
    },
  ],
});

/** Notes: titles only, unlinked until their bodies exist. */
const notes = (
  t: T,
): {
  heading: string;
  intro: string;
  entries: { title: string; glyph: GlyphName; meta?: string }[];
} => ({
  heading: t("Notes"),
  intro: t("Notes I’m still writing."),
  entries: [
    {
      title: t("Consolidating Lambda into Hono at Plannix"),
      glyph: "arrows-merge",
    },
    { title: t("What customer support taught me"), glyph: "headset" },
    { title: t("How I work with AI, in practice"), glyph: "robot" },
    {
      title: t("Track decisions, not clicks"),
      glyph: "signpost",
      meta: t("proposal, not built"),
    },
  ],
});

/** Preferred stack by category: official marks shown monochrome, one dry line
 * each. Architecture and OKR are not tools: they carry a drawn glyph and no
 * link. */
export type StackTool = {
  name: string;
  logo?: string;
  glyph?: "modules" | "target";
  href?: string;
  line: string;
};

const stack = (t: T): { category: string; tools: StackTool[] }[] => [
  {
    category: t("Build"),
    tools: [
      {
        name: "TypeScript",
        logo: "/stack/typescript.png",
        href: "https://www.typescriptlang.org",
        line: t("The language the code here is written in."),
      },
      {
        name: "React",
        logo: "/stack/react.svg",
        href: "https://react.dev",
        line: t("Product interfaces at Plannix and on this site."),
      },
      {
        name: "TanStack Start",
        logo: "/stack/tanstack.svg",
        href: "https://tanstack.com/start",
        line: t("My default for my own projects — this site included."),
      },
    ],
  },
  {
    category: t("Architecture"),
    tools: [
      {
        name: "Modular monolith · DDD · CQRS · Event\u2011driven",
        glyph: "modules",
        line: t(
          "Domain boundaries first, events between modules, one deployable until splitting earns its keep.",
        ),
      },
    ],
  },
  {
    category: t("Backend & infra"),
    tools: [
      {
        name: "Hono",
        logo: "/stack/hono.svg",
        href: "https://hono.dev",
        line: t("My backend library for API routing and middleware."),
      },
      {
        name: "SST",
        logo: "/stack/sst.svg",
        href: "https://sst.dev",
        line: t("Cloud infrastructure written as TypeScript."),
      },
      {
        name: "AWS",
        logo: "/stack/aws.png",
        href: "https://aws.amazon.com",
        line: t(
          "Lambda, EventBridge, SQS, DynamoDB — event\u2011driven in production.",
        ),
      },
      {
        name: "Upstash Redis",
        logo: "/stack/upstash.png",
        href: "https://upstash.com",
        line: t("Cache behind Cinema Milano, refreshed on a schedule."),
      },
      {
        name: "Vercel",
        logo: "/stack/vercel.svg",
        href: "https://vercel.com",
        line: t("Where Cinema Milano ships, a preview per push."),
      },
    ],
  },
  {
    category: t("Payments & integrations"),
    tools: [
      {
        name: "Stripe",
        logo: "/stack/stripe.svg",
        href: "https://stripe.com",
        line: t("Payments and subscriptions, through webhooks."),
      },
      {
        name: "Salt Edge",
        logo: "/stack/saltedge.png",
        href: "https://www.saltedge.com",
        line: t("Open-banking connections to banks."),
      },
      {
        name: "GoCardless",
        logo: "/stack/gocardless.svg",
        href: "https://gocardless.com",
        line: t("Bank account data through open banking."),
      },
      {
        name: "Flanks",
        logo: "/stack/flanks.png",
        href: "https://www.flanks.io",
        line: t("Aggregation of investment accounts."),
      },
      {
        name: "ActiveCampaign",
        logo: "/stack/activecampaign.webp",
        href: "https://www.activecampaign.com",
        line: t("Lifecycle email and automations."),
      },
      {
        name: "Airtable",
        logo: "/stack/airtable.svg",
        href: "https://www.airtable.com",
        line: t("Tables the team edits without a deploy."),
      },
      {
        name: "Cal.com",
        logo: "/stack/calcom.svg",
        href: "https://cal.com",
        line: t("Call booking."),
      },
      {
        name: "Zapier",
        logo: "/stack/zapier.svg",
        href: "https://zapier.com",
        line: t("Glue between tools, without code."),
      },
      {
        name: "Slack",
        logo: "/stack/slack.png",
        href: "https://slack.com",
        line: t("Alerts and team messages."),
      },
    ],
  },
  {
    category: t("Testing & tools"),
    tools: [
      {
        name: "Vitest",
        logo: "/stack/vitest.svg",
        href: "https://vitest.dev",
        line: t("Fast tests close to the code."),
      },
      {
        name: "Playwright",
        logo: "/stack/playwright.svg",
        href: "https://playwright.dev",
        line: t("Browser tests for the flows, kept few."),
      },
      {
        name: "Storybook",
        logo: "/stack/storybook.svg",
        href: "https://storybook.js.org",
        line: t("Components in isolation, the states that matter, on record."),
      },
      {
        name: "Bruno",
        logo: "/stack/bruno.png",
        href: "https://www.usebruno.com",
        line: t("API regression where the test diamond is widest."),
      },
      {
        name: "Oxlint + Oxfmt",
        logo: "/stack/oxc.svg",
        line: t("Migrated from Biome for speed."),
      },
      {
        name: "Turborepo",
        logo: "/stack/turborepo.png",
        href: "https://turbo.build",
        line: t("Monorepo tasks cached; CI reruns only what changed."),
      },
      {
        name: "GitHub Actions",
        logo: "/stack/githubactions.svg",
        href: "https://github.com/features/actions",
        line: t("CI runs the checks on every push."),
      },
    ],
  },
  {
    category: t("Product & observability"),
    tools: [
      {
        name: "Sentry",
        logo: "/stack/sentry.png",
        href: "https://sentry.io",
        line: t("Errors from production, tracked."),
      },
      {
        name: "PostHog",
        logo: "/stack/posthog.svg",
        href: "https://posthog.com",
        line: t(
          "A proposal, not built: events named after decisions, not clicks.",
        ),
      },
      {
        name: "Intercom",
        logo: "/stack/intercom.svg",
        href: "https://www.intercom.com",
        line: t("Customer support at Plannix; the questions feed the product."),
      },
    ],
  },
  {
    category: t("Working with AI"),
    tools: [
      {
        name: "Claude Code",
        logo: "/stack/claude.svg",
        href: "https://claude.ai/code",
        line: t("Agents implement; I decide; tests verify."),
      },
      {
        name: "GitHub",
        logo: "/stack/github.svg",
        href: "https://github.com/leobo96",
        line: t("Code, reviews and the agent plugins live here."),
      },
    ],
  },
  {
    category: t("Product & delivery"),
    tools: [
      {
        name: "Linear",
        logo: "/stack/linear.svg",
        href: "https://linear.app",
        line: t("Project management — backlog, cycles, shipping."),
      },
      {
        name: "OKR",
        glyph: "target",
        line: t("Objectives and key results — strategy into execution."),
      },
    ],
  },
];

const inventory = (t: T) => [
  {
    category: t("Frontend"),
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
    category: t("Backend"),
    tools: [
      { name: "Node.js" },
      { name: "REST APIs" },
      { name: "Repository pattern" },
      { name: "Event sourcing" },
      { name: "AWS CDK" },
    ],
  },
  {
    category: t("Testing & CI/CD"),
    tools: [
      { name: "React Testing Library" },
      { name: "knip" },
      { name: "pnpm" },
    ],
  },
  {
    category: t("Observability"),
    tools: [
      { name: "OpenTelemetry" },
      { name: "LaunchDarkly" },
      { name: "Mixpanel" },
    ],
  },
  {
    category: t("AI"),
    tools: [{ name: "Anthropic SDK" }],
  },
  {
    category: t("Side projects"),
    tools: [
      { name: "NestJS" },
      { name: "TypeORM" },
      { name: "Supabase / Postgres" },
      { name: "tRPC" },
      { name: "Remotion" },
    ],
  },
];

/** Books he likes or would hand to someone: English titles on the English page,
 * Italian editions on the Italian one. No links, reviews or ratings. */
const reading = (
  t: T,
): {
  heading: string;
  intro: string;
  books: { title: string; by: string; glyph: GlyphName }[];
} => ({
  heading: t("Reading"),
  intro: t("Books I like, or would hand to someone."),
  books: [
    {
      title: t("Conversations with David Foster Wallace"),
      by: t("ed. Stephen J. Burn"),
      glyph: "chat-circle",
    },
    { title: "Oriente Occidente", by: "Federico Rampini", glyph: "globe" },
    { title: "4 3 2 1", by: "Paul Auster", glyph: "number-square" },
    { title: t("The New York Trilogy"), by: "Paul Auster", glyph: "buildings" },
    { title: "Psicotrappole", by: "Giorgio Nardone", glyph: "spiral" },
    { title: t("Big Gods"), by: "Ara Norenzayan", glyph: "sun" },
    { title: t("Friends"), by: "Robin Dunbar", glyph: "users" },
    { title: t("The Moustache"), by: "Emmanuel Carrère", glyph: "smiley" },
    {
      title: t("The Unbearable Lightness of Being"),
      by: "Milan Kundera",
      glyph: "feather",
    },
    {
      title: t("I Am Alive and You Are Dead"),
      by: "Emmanuel Carrère",
      glyph: "eye",
    },
    { title: t("Refactoring"), by: "Martin Fowler", glyph: "arrows-clockwise" },
    { title: "Clean Craftsmanship", by: "Robert C. Martin", glyph: "broom" },
    { title: t("Foundation"), by: "Isaac Asimov", glyph: "planet" },
  ],
});

const content = (t: T) => ({
  signature: { mark: "LB", note: t("notes, late") },
  nav: nav(t),
  shell: shell(t),
  home: home(t),
  about: about(t),
  toolkit: toolkit(t),
  projects: projects(t),
  notes: notes(t),
  stack: {
    heading: t("Stack"),
    intro: t("What I reach for first, by task."),
    groups: stack(t),
    inventoryTitle: t("The rest of the inventory"),
    hide: t("Hide"),
    showAll: t("Show all"),
    inventory: inventory(t),
  },
  reading: reading(t),
  colophon: t("Set in Newsreader and system mono."),
});

/* Built once: the scroll spy takes the nav array as an effect dependency. */
export const CONTENT: Record<Locale, ReturnType<typeof content>> = {
  en: content((copy) => copy),
  // A string without Italian shows in English, never empty.
  it: content((copy) => IT[copy] ?? copy),
};
