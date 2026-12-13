import { useState } from "react";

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
    mark: "/assets/stack/typescript.png",
    alt: "",
    line: "The language everything here is written in.",
  },
  {
    name: "React",
    href: "https://react.dev",
    mark: "/assets/stack/react.svg",
    alt: "",
    line: "Components for product interfaces.",
  },
  {
    name: "TanStack Start",
    href: "https://tanstack.com/start",
    mark: "/assets/stack/tanstack.svg",
    alt: "",
    line: "My default for my own projects — this site included.",
  },
];

const ARCHITECTURE_DEVEX: StackItem[] = [
  {
    name: "Hono",
    href: "https://hono.dev",
    mark: "/assets/stack/hono.svg",
    alt: "",
    line: "A few well-organised apps instead of many Lambdas.",
  },
  {
    name: "SST",
    href: "https://sst.dev",
    mark: "/assets/stack/sst.svg",
    alt: "",
    line: "AWS infrastructure, defined in code.",
  },
  {
    name: "AWS",
    href: "https://aws.amazon.com",
    mark: "/assets/stack/aws.png",
    alt: "",
    line: "Where the backend runs: Lambda, event-driven.",
  },
  {
    name: "Upstash Redis",
    href: "https://upstash.com",
    mark: "/assets/stack/upstash.png",
    alt: "",
    line: "Redis for caching and state — fast, serverless, reliable.",
  },
];

const TESTING_TOOLS: StackItem[] = [
  {
    name: "Vitest",
    href: "https://vitest.dev",
    mark: "/assets/stack/vitest.svg",
    alt: "",
    line: "Fast tests close to the code.",
  },
  {
    name: "Playwright",
    href: "https://playwright.dev",
    mark: "/assets/stack/playwright.svg",
    alt: "",
    line: "Browser tests for the flows that matter.",
  },
  {
    name: "Storybook",
    href: "https://storybook.js.org",
    mark: "/assets/stack/storybook.svg",
    alt: "",
    line: "Components in isolation, states included.",
  },
  {
    name: "Bruno",
    href: "https://www.usebruno.com",
    mark: "/assets/stack/bruno.png",
    alt: "",
    line: "API client for testing and documenting endpoints.",
  },
  {
    name: "Biome",
    href: "https://biomejs.dev",
    mark: "/assets/stack/biome.svg",
    alt: "",
    line: "Lint, format and type-check in one tool.",
  },
  {
    name: "Turborepo",
    href: "https://turborepo.com",
    mark: "/assets/stack/turborepo.png",
    alt: "",
    line: "Monorepo build system for fast CI.",
  },
];

const OBSERVABILITY_PRODUCT: StackItem[] = [
  {
    name: "Sentry",
    href: "https://sentry.io",
    mark: "/assets/stack/sentry.png",
    alt: "",
    line: "Error tracking and observability in production.",
  },
  {
    name: "PostHog",
    href: "https://posthog.com",
    mark: "/assets/stack/posthog.svg",
    alt: "",
    line: "Product analytics and feature flags.",
  },
  {
    name: "Intercom",
    href: "https://www.intercom.com",
    mark: "/assets/stack/intercom.svg",
    alt: "",
    line: "Customer messaging and support platform.",
  },
];

const WORKING_WITH_AI: StackItem[] = [
  {
    name: "Claude Code",
    href: "https://claude.ai/code",
    mark: "/assets/stack/claude.svg",
    alt: "",
    line: "Agents implement; I decide; tests verify.",
  },
  {
    name: "GitHub",
    href: "https://github.com/leobo96",
    mark: "/assets/stack/github.svg",
    alt: "",
    line: "Code, reviews and the agent plugins live here.",
  },
];

type InventoryTool = { mark?: string; alt?: string; label: string };

const INVENTORY: { category: string; tools: InventoryTool[] }[] = [
  {
    category: "Frontend",
    tools: [
      { mark: "/assets/stack/nextjs.png", alt: "", label: "Next.js" },
      { mark: "/assets/stack/tanstack.svg", alt: "", label: "TanStack Query" },
      { mark: "/assets/stack/zod.png", alt: "", label: "Zod" },
      { mark: "/assets/stack/tailwind.png", alt: "", label: "Tailwind" },
      { mark: "/assets/stack/d3.png", alt: "", label: "D3.js" },
    ],
  },
  {
    category: "Backend",
    tools: [
      { mark: "/assets/stack/nodejs.png", alt: "", label: "Node.js" },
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
      { mark: "/assets/stack/stripe.png", alt: "", label: "Stripe webhooks" },
      { label: "SaltEdge" },
      { label: "GoCardless" },
    ],
  },
  {
    category: "Testing & CI/CD",
    tools: [
      {
        mark: "/assets/stack/testing-library.png",
        alt: "",
        label: "React Testing Library",
      },
      { mark: "/assets/stack/bruno.png", alt: "", label: "Bruno" },
      { mark: "/assets/stack/github.svg", alt: "", label: "GitHub Actions" },
      { mark: "/assets/stack/pnpm.png", alt: "", label: "pnpm" },
      { mark: "/assets/stack/turborepo.png", alt: "", label: "Turborepo" },
      { mark: "/assets/stack/biome.svg", alt: "", label: "Biome" },
    ],
  },
  {
    category: "Observability",
    tools: [
      {
        mark: "/assets/stack/opentelemetry.png",
        alt: "",
        label: "OpenTelemetry",
      },
      { mark: "/assets/stack/sentry.png", alt: "", label: "Sentry" },
      { mark: "/assets/stack/posthog.svg", alt: "", label: "PostHog" },
      { mark: "/assets/stack/intercom.svg", alt: "", label: "Intercom" },
    ],
  },
  {
    category: "AI",
    tools: [
      { mark: "/assets/stack/anthropic.png", alt: "", label: "Anthropic SDK" },
    ],
  },
  {
    category: "Side projects",
    tools: [
      { mark: "/assets/stack/nestjs.png", alt: "", label: "NestJS" },
      { mark: "/assets/stack/typeorm.png", alt: "", label: "TypeORM" },
      {
        mark: "/assets/stack/supabase.png",
        alt: "",
        label: "Supabase / Postgres",
      },
      { mark: "/assets/stack/trpc.png", alt: "", label: "tRPC" },
      { mark: "/assets/stack/remotion.png", alt: "", label: "Remotion" },
      { mark: "/assets/stack/vercel.png", alt: "", label: "Vercel" },
    ],
  },
];

function StackGrid({ items }: { items: StackItem[] }) {
  const count = items.length;
  return (
    <ul className={`stack-grid stack-grid-count-${Math.min(count, 3)}`}>
      {items.map((item) => (
        <li key={item.name} className="stack-item">
          <a className="stack-link" href={item.href}>
            <span className="stack-mark" aria-hidden="true">
              <img
                src={item.mark}
                alt={item.alt}
                width={28}
                height={28}
                loading="lazy"
              />
            </span>
            <span className="stack-body">
              <span className="stack-name">
                {item.name}
                <span aria-hidden="true"> ↗</span>
              </span>
              <span className="stack-line">{item.line}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Stack() {
  const [hiddenInventory, setHiddenInventory] = useState(false);

  const toggleInventory = () => {
    setHiddenInventory((prev) => !prev);
  };

  return (
    <section id="stack" className="section" aria-labelledby="stack-heading">
      <h2 id="stack-heading" className="section-heading">
        <span className="section-num" aria-hidden="true">
          05
        </span>
        {" — "}Stack
      </h2>
      <p className="entries-intro">
        What I reach for first, by job. The full inventory is folded underneath.
      </p>

      <div className="stack-group">
        <h3 className="stack-category">Build</h3>
        <StackGrid items={BUILD_CORE} />
      </div>

      <div className="stack-group">
        <h3 className="stack-category">Architecture</h3>
        <StackGrid items={ARCHITECTURE_DEVEX} />
      </div>

      <div className="stack-group">
        <h3 className="stack-category">Backend &amp; Infra</h3>
        <StackGrid items={ARCHITECTURE_DEVEX} />
      </div>

      <div className="stack-group">
        <h3 className="stack-category">Testing &amp; Tools</h3>
        <StackGrid items={TESTING_TOOLS} />
      </div>

      <div className="stack-group">
        <h3 className="stack-category">Product &amp; Observe</h3>
        <StackGrid items={OBSERVABILITY_PRODUCT} />
      </div>

      <div className="stack-group">
        <h3 className="stack-category">Working with AI</h3>
        <StackGrid items={WORKING_WITH_AI} />
      </div>

      <div className="stack-inventory-heading-row">
        <h3 className="stack-inventory-heading">The rest of the inventory</h3>
        <button className="stack-inventory-hide" onClick={toggleInventory}>HIDE</button>
      </div>
      <div className={["stack-inventory", hiddenInventory && "hidden"].join(" ")}>
        {INVENTORY.map((row) => (
          <div key={row.category} className="stack-inventory-row">
            <h4 className="stack-inventory-category">{row.category}</h4>
            <ul className="stack-inventory-tools">
              {row.tools.map((tool, i) => (
                <li key={tool.label} className="stack-inventory-tool">
                  {i > 0 && <span className="stack-inventory-sep">, </span>}
                  {tool.mark ? (
                    <img
                      src={tool.mark}
                      alt={tool.alt}
                      width={16}
                      height={16}
                      loading="lazy"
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
