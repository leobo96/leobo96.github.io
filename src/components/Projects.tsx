import { Typography } from "./Typography";

const PRODUCT_PROJECTS = [
  {
    title: "Plannix",
    href: "#",
    label: "PRODUCT ENGINEER · FINTECH · CURRENT ROLE",
    description:
      "Financial-planning product, full-stack — Hono and event-driven backends on AWS, plus the Claude Code workflow I set up for the team.",
  },
];

const SIDE_PROJECTS = [
  {
    title: "Cinema Milano oggi",
    href: "https://cinema-milano-six.vercel.app",
    codeHref: "https://github.com/leobo96/cinema-milano",
    label: "SIDE PROJECT · LIVE",
    image: "/assets/cinema-milano.webp",
    imageAlt: "Cinema Milano oggi: today's films with showtimes and cinemas",
    imageCaption: "Today, by film.",
    description:
      "Today's showtimes for Milan's independent cinemas, readable by film or by cinema. No ticketing.",
    tags: [
      { label: "A poster", href: "#" },
      { label: "Code", href: "https://github.com/leobo96/cinema-milano" },
    ],
  },
];

const AI_PROJECTS = [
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
];

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-[72px]"
      aria-labelledby="projects-heading"
    >
      <Typography
        preset="section"
        colorScheme="secondary"
        as="h2"
        id="projects-heading"
        className="mb-[8px]"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          03
        </span>
        {" — "}Projects
      </Typography>

      <Typography
        preset="label"
        colorScheme="secondary"
        as="h3"
        className="mb-[16px] pl-[2px]"
      >
        Product Projects
      </Typography>

      <div className="flex flex-col gap-[12px] mb-[32px] pt-[16px] border-t border-border-subtle">
        <div className="project-featured-body">
          <Typography preset="label" colorScheme="secondary" as="span">
            {PRODUCT_PROJECTS[0].label}
          </Typography>
          <Typography
            size="mark"
            weight="bold"
            as="h3"
            className="m-0 text-text-primary"
          >
            <a href={PRODUCT_PROJECTS[0].href}>{PRODUCT_PROJECTS[0].title}</a>
          </Typography>
          <Typography
            size="entryName"
            colorScheme="secondary"
            as="p"
            className="m-0 leading-[1.6]"
          >
            {PRODUCT_PROJECTS[0].description}
          </Typography>
        </div>
      </div>

      <div className="grid grid-cols-[340px_1fr] gap-[48px] items-start mb-[48px]">
        <figure className="m-0">
          <a
            href={SIDE_PROJECTS[0].href}
            aria-label={`${SIDE_PROJECTS[0].title} — open the site`}
          >
            <img
              src={SIDE_PROJECTS[0].image}
              alt={SIDE_PROJECTS[0].imageAlt}
              width={960}
              height={469}
              loading="lazy"
              className="w-full h-auto block rounded-card"
            />
          </a>
          <Typography
            size="rail"
            weight="regular"
            colorScheme="secondary"
            as="span"
            className="italic mt-[8px]"
          >
            {SIDE_PROJECTS[0].imageCaption}
          </Typography>
        </figure>
        <div className="project-side-body">
          <Typography
            preset="label"
            colorScheme="secondary"
            as="span"
            className="block mb-[8px]"
          >
            {SIDE_PROJECTS[0].label}
          </Typography>
          <Typography
            size="markSm"
            weight="bold"
            as="h3"
            className="m-0 mb-[12px] text-text-primary"
          >
            <a href={SIDE_PROJECTS[0].href}>{SIDE_PROJECTS[0].title}</a>
          </Typography>
          <Typography
            size="entryName"
            colorScheme="secondary"
            as="p"
            className="m-0 mb-[16px] leading-[1.6]"
          >
            {SIDE_PROJECTS[0].description}
          </Typography>
          <div className="flex gap-[6px] flex-wrap">
            {SIDE_PROJECTS[0].tags.map((tag, i) => (
              <span
                key={tag.label}
                className="font-serif text-[14px] text-text-secondary"
              >
                {i > 0 && <span className="text-text-secondary"> · </span>}
                <a
                  className="text-accent-primary underline underline-[1px] underline-offset-[2px]"
                  href={tag.href}
                >
                  {tag.label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>

      <Typography
        preset="label"
        colorScheme="secondary"
        as="h3"
        className="mb-[16px] pl-[2px]"
      >
        AI Projects
      </Typography>
      <ul className="grid grid-cols-2 gap-[24px] list-none p-0 m-0">
        {AI_PROJECTS.map((p, i) => (
          <li key={p.name} className="flex flex-col gap-[4px]">
            <Typography
              size="label"
              weight="bold"
              colorScheme="accent"
              as="span"
              aria-hidden="true"
            >
              03.{i + 1}
            </Typography>
            <Typography
              size="entryName"
              weight="bold"
              colorScheme="primary"
              as="span"
            >
              {p.name} →
            </Typography>
            <Typography
              size="entryLine"
              colorScheme="secondary"
              as="span"
              className="m-0 leading-[1.6]"
            >
              {p.description}
            </Typography>
          </li>
        ))}
      </ul>
    </section>
  );
}
