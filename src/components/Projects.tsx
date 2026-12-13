import { ExternalLink } from "./ExternalLink";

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
    tags: [{ label: "A poster", href: "#" }, { label: "Code", href: "https://github.com/leobo96/cinema-milano" }],
  },
];

const AI_PROJECTS = [
  {
    name: "leo-cto",
    description: "The orchestrator: sizes each change, routes and briefs the roles, coordinates review.",
  },
  {
    name: "leo-product",
    description: "The product team as agents: PM, design and engineering roles, each with a parallel reviewer.",
  },
  {
    name: "leo-visual",
    description: "Visual foundations, colour and typography rules, web and slide design — judged by a parallel reviewer.",
  },
  {
    name: "leo-dev-ex",
    description: "Developer experience for agents and codebase: rules into enforcement, declutter, analytics audits.",
  },
  {
    name: "leo-qa",
    description: "Independent verification: test architecture, suite audits by what each test protects, sign-off gate.",
  },
  {
    name: "leo-guardians",
    description: "Guard hooks and lint rules that stop risky commands before they run — force-push, prod, lockfiles.",
  },
  {
    name: "leo-librari",
    description: "Docs governance: raw sources as truth, a curated wiki built from them one approved page at a time.",
  },
  {
    name: "leo-copywriter",
    description: "Personal copy as a builder/reviewer split: drafts from a claim ledger, reviewed in a fresh context.",
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="section"
      aria-labelledby="projects-heading"
    >
      <h2 id="projects-heading" className="section-heading">
        <span className="section-num" aria-hidden="true">
          03
        </span>
        {" — "}Projects
      </h2>

      <h3 className="project-category">Product Projects</h3>

      <div className="project-featured">
        <div className="project-featured-body">
          <span className="project-featured-label">{PRODUCT_PROJECTS[0].label}</span>
          <h3 className="project-featured-title">
            <a href={PRODUCT_PROJECTS[0].href}>{PRODUCT_PROJECTS[0].title}</a>
          </h3>
          <p className="project-featured-desc">{PRODUCT_PROJECTS[0].description}</p>
        </div>
      </div>

      <div className="project-side">
        <figure className="project-side-figure">
          <a href={SIDE_PROJECTS[0].href} aria-label={`${SIDE_PROJECTS[0].title} — open the site`}>
            <img
              src={SIDE_PROJECTS[0].image}
              alt={SIDE_PROJECTS[0].imageAlt}
              width={960}
              height={469}
              loading="lazy"
            />
          </a>
          <figcaption>{SIDE_PROJECTS[0].imageCaption}</figcaption>
        </figure>
        <div className="project-side-body">
          <span className="project-side-label">{SIDE_PROJECTS[0].label}</span>
          <h3 className="project-side-title">
            <a href={SIDE_PROJECTS[0].href}>{SIDE_PROJECTS[0].title}</a>
          </h3>
          <p className="project-side-desc">{SIDE_PROJECTS[0].description}</p>
          <div className="project-side-tags">
            {SIDE_PROJECTS[0].tags.map((tag, i) => (
              <span key={tag.label} className="project-side-tag">
                {i > 0 && <span className="project-side-sep"> · </span>}
                <a className="entry-inline-link" href={tag.href}>
                  {tag.label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>

      <h3 className="project-category">AI Projects</h3>
      <ul className="project-ai-grid">
        {AI_PROJECTS.map((p) => (
          <li key={p.name} className="project-ai-item">
            <span className="project-ai-name">{p.name} →</span>
            <span className="project-ai-desc">{p.description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
