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
      <h2
        id="projects-heading"
        className="font-mono text-[14px] tracking-[0.14em] uppercase text-text-secondary mb-[8px]"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          03
        </span>
        {" — "}Projects
      </h2>

      <h3 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary mb-[16px] pl-[2px]">
        Product Projects
      </h3>

      <div className="flex flex-col gap-[12px] mb-[32px] pt-[16px] border-t border-border-subtle">
        <div className="project-featured-body">
          <span className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary">
            {PRODUCT_PROJECTS[0].label}
          </span>
          <h3 className="font-serif text-[32px] font-bold leading-[1.2] m-0 text-text-primary">
            <a href={PRODUCT_PROJECTS[0].href}>{PRODUCT_PROJECTS[0].title}</a>
          </h3>
          <p className="font-serif text-[17px] leading-[1.6] text-text-secondary m-0">
            {PRODUCT_PROJECTS[0].description}
          </p>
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
          <figcaption className="font-serif text-[14px] italic text-text-secondary mt-[8px]">
            {SIDE_PROJECTS[0].imageCaption}
          </figcaption>
        </figure>
        <div className="project-side-body">
          <span className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary block mb-[8px]">
            {SIDE_PROJECTS[0].label}
          </span>
          <h3 className="font-serif text-[24px] font-bold leading-[1.25] m-0 mb-[12px] text-text-primary">
            <a href={SIDE_PROJECTS[0].href}>{SIDE_PROJECTS[0].title}</a>
          </h3>
          <p className="font-serif text-[17px] leading-[1.6] text-text-secondary m-0 mb-[16px]">
            {SIDE_PROJECTS[0].description}
          </p>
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

      <h3 className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary mb-[16px] pl-[2px]">
        AI Projects
      </h3>
      <ul className="grid grid-cols-2 gap-[24px] list-none p-0 m-0">
        {AI_PROJECTS.map((p, i) => (
          <li key={p.name} className="flex flex-col gap-[4px]">
            <span
              className="font-mono text-[13px] tracking-[0.14em] uppercase text-accent-primary"
              aria-hidden="true"
            >
              03.{i + 1}
            </span>
            <span className="font-serif text-[17px] font-bold text-text-primary">
              {p.name} →
            </span>
            <span className="font-serif text-[15px] leading-[1.6] text-text-secondary m-0">
              {p.description}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
