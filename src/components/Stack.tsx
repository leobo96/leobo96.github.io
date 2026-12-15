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
import markPlaywright from "../assets/stack/playwright.svg";
import markPosthog from "../assets/stack/posthog.svg";
import markReact from "../assets/stack/react.svg";
import markSentry from "../assets/stack/sentry.png";
import markSst from "../assets/stack/sst.svg";
import markStorybook from "../assets/stack/storybook.svg";
import markSupabase from "../assets/stack/supabase.png";
import markTailwind from "../assets/stack/tailwind.png";
import markTanstack from "../assets/stack/tanstack.svg";
import markTrpc from "../assets/stack/trpc.png";
import markTurborepo from "../assets/stack/turborepo.png";
import markTypeorm from "../assets/stack/typeorm.png";
import markTypescript from "../assets/stack/typescript.png";
import markUpstash from "../assets/stack/upstash.png";
import markVitest from "../assets/stack/vitest.svg";
import markZod from "../assets/stack/zod.png";
import { copy } from "../copy";
import { Typography } from "./Typography";

type StackItem = {
  name: string;
  href: string;
  mark: string;
  alt: string;
  line: string;
};

const ITEM_MARKS: Record<string, string> = {
  typescript: markTypescript,
  react: markReact,
  "tanstack-start": markTanstack,
  hono: markHono,
  sst: markSst,
  aws: markAws,
  "upstash-redis": markUpstash,
  nodejs: markNodejs,
  typeorm: markTypeorm,
  trpc: markTrpc,
  vitest: markVitest,
  playwright: markPlaywright,
  storybook: markStorybook,
  bruno: markBruno,
  biome: markBiome,
  turborepo: markTurborepo,
  sentry: markSentry,
  posthog: markPosthog,
  intercom: markIntercom,
  "claude-code": markClaude,
  github: markGithub,
  nextjs: markNextjs,
  "tanstack-query": markTanstack,
  zod: markZod,
  tailwind: markTailwind,
  "d3.js": markD3,
  anthropic: markAnthropic,
  nestjs: markNestjs,
  supabase: markSupabase,
};

function markFor(name: string): string {
  const key = name.toLowerCase().replace(/\s+/g, "-");
  return ITEM_MARKS[key] || markTypescript;
}

function buildStackItems(
  items: (typeof copy.stack.items)[keyof typeof copy.stack.items],
): { name: string; href: string; mark: string; alt: string; line: string }[] {
  return items.map((item) => ({
    name: item.name,
    href: item.href ?? "",
    mark: markFor(item.name),
    alt: "",
    line: item.line ?? item.description ?? "",
  }));
}

const BUILD_CORE = buildStackItems(copy.stack.items.buildCore);
const ARCHITECTURE_DEVEX = buildStackItems(copy.stack.items.architectureDevEx);
const BACKEND_INFRA = buildStackItems(copy.stack.items.backendInfra);
const TESTING_TOOLS = buildStackItems(copy.stack.items.testingTools);
const OBSERVABILITY_PRODUCT = buildStackItems(
  copy.stack.items.observabilityProduct,
);
const WORKING_WITH_AI = buildStackItems(copy.stack.items.workingWithAI);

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
              <Typography
                size="entryName"
                weight="bold"
                colorScheme="primary"
                as="span"
              >
                {item.name}
                <Typography
                  size="tiny"
                  colorScheme="secondary"
                  as="span"
                  aria-hidden="true"
                >
                  {" "}
                  ↗
                </Typography>
              </Typography>
              <Typography
                size="entryLine"
                weight="regular"
                colorScheme="secondary"
                as="span"
              >
                {item.line}
              </Typography>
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
      <div className="flex flex-col gap-[4px]">
        <Typography
          preset="section"
          colorScheme="secondary"
          as="h2"
          id="stack-heading"
        >
          <span className="section-num text-accent-primary" aria-hidden="true">
            {copy.stack.sectionNum}
          </span>
          {" — "}
          {copy.stack.sectionTitle}
        </Typography>
        <Typography preset="body" colorScheme="secondary" as="p">
          {copy.stack.intro}
        </Typography>
      </div>
      <div className="flex flex-col gap-[12px]">
        <Typography preset="label" colorScheme="secondary" as="h3">
          {copy.stack.buildLabel}
        </Typography>
        <StackGrid items={BUILD_CORE} />
      </div>
      <div className="flex flex-col gap-[12px]">
        <Typography preset="label" colorScheme="secondary" as="h3">
          {copy.stack.architectureLabel}
        </Typography>
        <StackGrid items={ARCHITECTURE_DEVEX} />
      </div>
      <div className="flex flex-col gap-[12px]">
        <Typography preset="label" colorScheme="secondary" as="h3">
          {copy.stack.backendLabel}
        </Typography>
        <StackGrid items={BACKEND_INFRA} />
      </div>
      <div className="flex flex-col gap-[12px]">
        <Typography preset="label" colorScheme="secondary" as="h3">
          {copy.stack.testingLabel}
        </Typography>
        <StackGrid items={TESTING_TOOLS} />
      </div>
      <div className="flex flex-col gap-[12px]">
        <Typography preset="label" colorScheme="secondary" as="h3">
          {copy.stack.productLabel}
        </Typography>
        <StackGrid items={OBSERVABILITY_PRODUCT} />
      </div>
      <div className="flex flex-col gap-[12px]">
        <Typography preset="label" colorScheme="secondary" as="h3">
          {copy.stack.aiLabel}
        </Typography>
        <StackGrid items={WORKING_WITH_AI} />
      </div>
      <div className="flex justify-between items-baseline">
        <Typography
          size="section"
          weight="bold"
          colorScheme="secondary"
          as="h3"
        >
          {copy.stack.hideLabel}
        </Typography>
        <button
          type="button"
          className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary bg-none border-none cursor-pointer p-0 underline hover:text-text-primary"
          onClick={toggleInventory}
        >
          {copy.stack.hideButton}
        </button>
      </div>
      <div className={hiddenInventory ? "hidden" : "flex flex-col gap-[20px]"}>
        {copy.stack.inventory.map((row) => (
          <div key={row.category} className="flex flex-col gap-[8px]">
            <Typography
              size="label"
              weight="bold"
              colorScheme="secondary"
              as="h4"
            >
              {row.category}
            </Typography>
            <ul className="flex flex-wrap gap-0 list-none p-0 m-0">
              {row.tools.map((tool, i) => (
                <li key={tool} className="inline-flex items-center gap-[6px]">
                  {i > 0 && (
                    <Typography size="tiny" colorScheme="secondary" as="span">
                      ,{" "}
                    </Typography>
                  )}
                  <Typography
                    size="entryLine"
                    weight="bold"
                    colorScheme="primary"
                    as="span"
                  >
                    {tool}
                  </Typography>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
