import { ExternalLink } from "./ExternalLink";

const PRODUCT_PROJECTS = [
  {
    title: "Cinema Milano oggi",
    href: "https://cinema-milano-six.vercel.app",
    codeHref: "https://github.com/leobo96/cinema-milano",
    teaser:
      "Today's showtimes for Milan's independent cinemas, readable by film or by cinema. No ticketing.",
    image: "/cinema-milano.webp",
    imageAlt: "Cinema Milano oggi: today's films with showtimes and cinemas",
    imageCaption: "Today, by film.",
  },
];

const AI_PROJECTS = [
  {
    title: "leo-agent-plugins",
    href: "https://leobo96.github.io/leo-agent-plugins/",
    githubHref: "https://github.com/leobo96/leo-agent-plugins",
    wikiHref: "https://leobo96.github.io/leo-agent-plugins/",
    teaser:
      "My working method written down — role agents and their skills, guard hooks, lint rules. I decide structure and trade-offs; agents implement; tests and CI verify.",
    caption:
      "15 plugin grouped by role area — Lead/Routing, Product Team, QA & Security, Platform & ProdOps, DevEx & Guardians, Visual & Copywriter, Librarian — described on the project wiki.",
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
      <div className="project-group">
        <h3 className="project-category">Product Projects</h3>
        <ol className="entries">
          {PRODUCT_PROJECTS.map((p, i) => (
            <li key={p.title} className="entry entry-linked">
              <span className="entry-num" aria-hidden="true">
                3.{i + 1}
              </span>
              <div className="entry-body">
                <p className="entry-label">Project</p>
                <h3 className="entry-title">
                  <a href={p.href}>{p.title}</a>
                </h3>
                <p className="entry-teaser">
                  <span>{p.teaser}</span>{" "}
                  <a className="entry-inline-link" href={p.codeHref}>
                    Code
                  </a>
                  <span>.</span>
                </p>
                <figure className="entry-figure">
                  <a href={p.href} aria-label={`${p.title} — open the site`}>
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={960}
                      height={469}
                      loading="lazy"
                    />
                  </a>
                  <figcaption>{p.imageCaption}</figcaption>
                </figure>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="project-group">
        <h3 className="project-category">AI Projects</h3>
        <ol className="entries">
          {AI_PROJECTS.map((p, i) => (
            <li key={p.title} className="entry entry-linked">
              <span className="entry-num" aria-hidden="true">
                3.{PRODUCT_PROJECTS.length + i + 1}
              </span>
              <div className="entry-body">
                <p className="entry-label">Project</p>
                <h3 className="entry-title">
                  <a href={p.href}>{p.title}</a>
                </h3>
                <p className="entry-teaser">
                  <span>{p.teaser}</span>
                </p>
                <p className="entry-wiki">
                  <span>Structured plugin overview on the </span>
                  <ExternalLink href={p.wikiHref}>project wiki</ExternalLink>
                  <span> — {p.caption}</span>
                </p>
                <p className="entry-github">
                  <span>Source code on </span>
                  <ExternalLink href={p.githubHref}>GitHub</ExternalLink>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
