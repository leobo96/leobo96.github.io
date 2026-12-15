import { useState } from "react";

import markAnthropic from "../assets/stack/anthropic.png";
import markAws from "../assets/stack/aws.png";
import markBiome from "../assets/stack/biome.svg";
import markBruno from "../assets/stack/bruno.png";
import markClaude from "../assets/stack/claude.svg";
import markD3 from "../assets/stack/d3.png";
import markGithub from "../assets/stack/github.svg";
import markHono from "../assets/stack/hono.svg";
import markIntercom from "../assets/stack/intercom.svg";
import markNestjs from "../assets/stack/nestjs.png";
import markNextjs from "../assets/stack/nextjs.png";
import markNodejs from "../assets/stack/nodejs.png";
import markOpentelemetry from "../assets/stack/opentelemetry.png";
import markPlaywright from "../assets/stack/playwright.svg";
import markPnpm from "../assets/stack/pnpm.png";
import markPosthog from "../assets/stack/posthog.svg";
import markReact from "../assets/stack/react.svg";
import markRemotion from "../assets/stack/remotion.png";
import markSentry from "../assets/stack/sentry.png";
import markSst from "../assets/stack/sst.svg";
import markStorybook from "../assets/stack/storybook.svg";
import markStripe from "../assets/stack/stripe.png";
import markSupabase from "../assets/stack/supabase.png";
import markTailwind from "../assets/stack/tailwind.png";
import markTanstack from "../assets/stack/tanstack.svg";
import markTestingLibrary from "../assets/stack/testing-library.png";
import markTrpc from "../assets/stack/trpc.png";
import markTurborepo from "../assets/stack/turborepo.png";
import markTypeorm from "../assets/stack/typeorm.png";
import markTypescript from "../assets/stack/typescript.png";
import markUpstash from "../assets/stack/upstash.png";
import markVercel from "../assets/stack/vercel.png";
import markVitest from "../assets/stack/vitest.svg";
import markZod from "../assets/stack/zod.png";

type StackItem = {
  name: string;
  href: string;
  mark: string;
  alt: string;
  line: string;
};

const BUILD_CORE: StackItem[] = [
  {
    name: "TypeScript",
    href: "https://www.typescriptlang.org",
    mark: markTypescript,
    alt: "",
    line: "The language everything here is written in.",
  },
  {
    name: "React",
    href: "https://react.dev",
    mark: markReact,
    alt: "",
    line: "Components for product interfaces.",
  },
  {
    name: "TanStack Start",
    href: "https://tanstack.com/start",
    mark: markTanstack,
    alt: "",
    line: "My default for my own projects — this site included.",
  },
];

const ARCHITECTURE_DEVEX: StackItem[] = [
  {
    name: "Hono",
    href: "https://hono.dev",
    mark: markHono,
    alt: "",
    line: "A few well-organised apps instead of many Lambdas.",
  },
  {
    name: "SST",
    href: "https://sst.dev",
    mark: markSst,
    alt: "",
    line: "AWS infrastructure, defined in code.",
  },
  {
    name: "AWS",
    href: "https://aws.amazon.com",
    mark: markAws,
    alt: "",
    line: "Where the backend runs: Lambda, event-driven.",
  },
  {
    name: "Upstash Redis",
    href: "https://upstash.com",
    mark: markUpstash,
    alt: "",
    line: "Redis for caching and state — fast, serverless, reliable.",
  },
];

const BACKEND_INFRA: StackItem[] = [
  {
    name: "Node.js",
    href: "https://nodejs.org",
    mark: markNodejs,
    alt: "",
    line: "Runtime for backend services.",
  },
  {
    name: "Next.js",
    href: "https://nextjs.org",
    mark: markNextjs,
    alt: "",
    line: "Full-stack React framework.",
  },
  {
    name: "TypeORM",
    href: "https://typeorm.io",
    mark: markTypeorm,
    alt: "",
    line: "Data mapper ORM for TypeScript.",
  },
  {
    name: "tRPC",
    href: "https://trpc.io",
    mark: markTrpc,
    alt: "",
    line: "End-to-end typesafe APIs.",
  },
];

const TESTING_TOOLS: StackItem[] = [
  {
    name: "Vitest",
    href: "https://vitest.dev",
    mark: markVitest,
    alt: "",
    line: "Fast tests close to the code.",
  },
  {
    name: "Playwright",
    href: "https://playwright.dev",
    mark: markPlaywright,
    alt: "",
    line: "Browser tests for the flows that matter.",
  },
  {
    name: "Storybook",
    href: "https://storybook.js.org",
    mark: markStorybook,
    alt: "",
    line: "Components in isolation, states included.",
  },
  {
    name: "Bruno",
    href: "https://www.usebruno.com",
    mark: markBruno,
    alt: "",
    line: "API client for testing and documenting endpoints.",
  },
  {
    name: "Biome",
    href: "https://biomejs.dev",
    mark: markBiome,
    alt: "",
    line: "Lint, format and type-check in one tool.",
  },
  {
    name: "Turborepo",
    href: "https://turborepo.com",
    mark: markTurborepo,
    alt: "",
    line: "Monorepo build system for fast CI.",
  },
];

const OBSERVABILITY_PRODUCT: StackItem[] = [
  {
    name: "Sentry",
    href: "https://sentry.io",
    mark: markSentry,
    alt: "",
    line: "Error tracking and observability in production.",
  },
  {
    name: "PostHog",
    href: "https://posthog.com",
    mark: markPosthog,
    alt: "",
    line: "Product analytics and feature flags.",
  },
  {
    name: "Intercom",
    href: "https://www.intercom.com",
    mark: markIntercom,
    alt: "",
    line: "Customer messaging and support platform.",
  },
];

const WORKING_WITH_AI: StackItem[] = [
  {
    name: "Claude Code",
    href: "https://claude.ai/code",
    mark: markClaude,
    alt: "",
    line: "Agents implement; I decide; tests verify.",
  },
  {
    name: "GitHub",
    href: "https://github.com/leobo96",
    mark: markGithub,
    alt: "",
    line: "Code, reviews and the agent plugins live here.",
  },
];

type InventoryTool = { mark?: string; alt?: string; label: string };

const INVENTORY: { category: string; tools: InventoryTool[] }[] = [
  {
    category: "Frontend",
    tools: [
      { mark: markNextjs, alt: "", label: "Next.js" },
      { mark: markTanstack, alt: "", label: "TanStack Query" },
      { mark: markZod, alt: "", label: "Zod" },
      { mark: markTailwind, alt: "", label: "Tailwind" },
      { mark: markD3, alt: "", label: "D3.js" },
    ],
  },
  {
    category: "Backend",
    tools: [
      { mark: markNodejs, alt: "", label: "Node.js" },
      { label: "REST APIs" },
      { label: "DDD" },
      { label: "CQRS" },
      { label: "Repository pattern" },
      { label: "Event-driven architecture" },
    ],
  },
  {
    category: "AWS",
    tools: [
      { label: "AWS Lambda" },
      { label: "AWS EventBridge" },
      { label: "AWS SQS" },
      { label: "AWS DynamoDB" },
      { label: "AWS CDK" },
      { label: "AWS S3" },
      { label: "AWS SSM" },
    ],
  },
  {
    category: "Payments & integrations",
    tools: [
      { mark: markStripe, alt: "", label: "Stripe webhooks" },
      { label: "SaltEdge" },
      { label: "GoCardless" },
    ],
  },
  {
    category: "Testing & CI/CD",
    tools: [
      { mark: markTestingLibrary, alt: "", label: "React Testing Library" },
      { mark: markBruno, alt: "", label: "Bruno" },
      { mark: markGithub, alt: "", label: "GitHub Actions" },
      { mark: markPnpm, alt: "", label: "pnpm" },
      { mark: markTurborepo, alt: "", label: "Turborepo" },
      { mark: markBiome, alt: "", label: "Biome" },
    ],
  },
  {
    category: "Observability",
    tools: [
      { mark: markOpentelemetry, alt: "", label: "OpenTelemetry" },
      { mark: markSentry, alt: "", label: "Sentry" },
      { mark: markPosthog, alt: "", label: "PostHog" },
      { mark: markIntercom, alt: "", label: "Intercom" },
    ],
  },
  {
    category: "AI",
    tools: [{ mark: markAnthropic, alt: "", label: "Anthropic SDK" }],
  },
  {
    category: "Side projects",
    tools: [
      { mark: markNestjs, alt: "", label: "NestJS" },
      { mark: markTypeorm, alt: "", label: "TypeORM" },
      { mark: markSupabase, alt: "", label: "Supabase / Postgres" },
      { mark: markTrpc, alt: "", label: "tRPC" },
      { mark: markRemotion, alt: "", label: "Remotion" },
      { mark: markVercel, alt: "", label: "Vercel" },
    ],
  },
];

function StackGrid({ items }: { items: StackItem[] }) {
  const count = items.length;
  return (
    <ul
      className="grid gap-[16px] list-none p-0 m-0"
      style={{ gridTemplateColumns: `repeat(${Math.min(count, 3)}, 1fr)` }}
    >
      {items.map((item) => (
        <li key={item.name}>
          <a
            className="flex gap-[12px] items-start text-text-primary text-decoration-none p-[14px] border border-border-subtle rounded-card transition-[border-color] duration-[var(--motion-duration-hover)] ease-[var(--motion-ease-out)] hover:border-accent-primary"
            href={item.href}
          >
            <span className="shrink-0 w-[28px] h-[28px]" aria-hidden="true">
              <img
                src={item.mark}
                alt={item.alt}
                width={28}
                height={28}
                loading="lazy"
                className="w-full h-full object-contain block"
              />
            </span>
            <span>
              <span className="font-serif font-bold text-[17px] leading-[1.3] text-text-primary inline">
                {item.name}
                <span aria-hidden="true"> ↗</span>
              </span>
              <span className="font-serif text-[15px] leading-[1.6] text-text-secondary">
                {item.line}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Stack() {
  const [hiddenInventory, setHiddenInventory] = useState(false);
  const toggleInventory = () => setHiddenInventory((prev) => !prev);

  return (
    <section
      id="stack"
      className="scroll-mt-[72px]"
      aria-labelledby="stack-heading"
    >
      <h2
        id="stack-heading"
        className="font-mono text-[14px] tracking-[0.14em] uppercase text-text-secondary mb-[8px]"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          05
        </span>
        {" — "}Stack
      </h2>
      <p className="font-serif text-[clamp(18px,4vw,19px)] leading-[1.65] text-text-secondary mb-[32px]">
        What I reach for first, by job. The full inventory is folded underneath.
      </p>
      <div className="mb-[32px]">
        <h3 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary mb-[16px] pl-[2px]">
          Build
        </h3>
        <StackGrid items={BUILD_CORE} />
      </div>
      <div className="mb-[32px]">
        <h3 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary mb-[16px] pl-[2px]">
          Architecture
        </h3>
        <StackGrid items={ARCHITECTURE_DEVEX} />
      </div>
      <div className="mb-[32px]">
        <h3 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary mb-[16px] pl-[2px]">
          Backend &amp; Infra
        </h3>
        <StackGrid items={BACKEND_INFRA} />
      </div>
      <div className="mb-[32px]">
        <h3 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary mb-[16px] pl-[2px]">
          Testing & Tools
        </h3>
        <StackGrid items={TESTING_TOOLS} />
      </div>
      <div className="mb-[32px]">
        <h3 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary mb-[16px] pl-[2px]">
          Product & Observe
        </h3>
        <StackGrid items={OBSERVABILITY_PRODUCT} />
      </div>
      <div className="mb-[32px]">
        <h3 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary mb-[16px] pl-[2px]">
          Working with AI
        </h3>
        <StackGrid items={WORKING_WITH_AI} />
      </div>
      <div className="flex justify-between items-baseline mt-[32px] mb-[16px]">
        <h3 className="font-mono text-[14px] tracking-[0.14em] uppercase text-text-secondary mt-[32px] mb-[16px]">
          The rest of the inventory
        </h3>
        <button
          type="button"
          className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary bg-none border-none cursor-pointer p-0 underline hover:text-text-primary"
          onClick={toggleInventory}
        >
          HIDE
        </button>
      </div>
      <div className={hiddenInventory ? "hidden" : "flex flex-col gap-[20px]"}>
        {INVENTORY.map((row) => (
          <div key={row.category} className="flex flex-col gap-[8px]">
            <h4 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary">
              {row.category}
            </h4>
            <ul className="flex flex-wrap gap-0 list-none p-0 m-0">
              {row.tools.map((tool, i) => (
                <li
                  key={tool.label}
                  className="inline-flex items-center gap-[6px] font-serif text-[15px] text-text-primary mb-[4px]"
                >
                  {i > 0 && <span className="text-text-secondary">, </span>}
                  {tool.mark ? (
                    <img
                      src={tool.mark}
                      alt={tool.alt}
                      width={16}
                      height={16}
                      loading="lazy"
                      className="w-[16px] h-[16px] object-contain block"
                    />
                  ) : null}
                  <span>{tool.label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
