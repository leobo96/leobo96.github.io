import { copy } from "../copy";
import { Typography } from "./Typography";

export function Projects() {
  const side0 = copy.projects.side[0];
  if (!side0) return null;
  return (
    <section
      id="projects"
      className="scroll-mt-[72px]"
      aria-labelledby="projects-heading"
    >
      <div className="flex flex-col gap-[6px]">
        <Typography
          preset="section"
          colorScheme="secondary"
          as="h2"
          id="projects-heading"
        >
          <Typography
            size="label"
            weight="bold"
            colorScheme="accent"
            as="span"
            aria-hidden="true"
          >
            {copy.projects.sectionNum}
          </Typography>
          {" — "}
          {copy.projects.sectionTitle}
        </Typography>
        <Typography preset="label" colorScheme="secondary" as="h3">
          Product Projects
        </Typography>
      </div>

      <div className="flex flex-col gap-[12px] mb-[32px] pt-[16px] border-t border-border-subtle">
        <div className="project-featured-body flex flex-col gap-[4px]">
          <Typography preset="label" colorScheme="secondary" as="span">
            {copy.projects.product[0].label}
          </Typography>
          <Typography size="mark" weight="bold" as="h3">
            <a href={copy.projects.product[0].href}>
              {copy.projects.product[0].title}
            </a>
          </Typography>
          <Typography size="entryName" colorScheme="secondary" as="p">
            {copy.projects.product[0].description}
          </Typography>
        </div>
      </div>

      <div className="grid grid-cols-[340px_1fr] gap-[48px] mb-[48px]">
        <figure className="m-0">
          <a href={side0.href} aria-label={`${side0.title} — open the site`}>
            <img
              src={side0.image}
              alt={side0.imageAlt}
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
          >
            {side0.imageCaption}
          </Typography>
        </figure>
        <div className="project-side-body flex flex-col gap-[4px]">
          <Typography preset="label" colorScheme="secondary" as="span">
            {side0.label}
          </Typography>
          <Typography size="markSm" weight="bold" as="h3">
            <a href={side0.href}>{side0.title}</a>
          </Typography>
          <Typography size="entryName" colorScheme="secondary" as="p">
            {side0.description}
          </Typography>
          <div className="flex gap-[6px] flex-wrap">
            {side0.tags?.map((tag) => (
              <span
                key={tag.label}
                className="font-serif text-[14px] text-text-secondary"
              >
                {(side0.tags?.indexOf(tag) ?? -1) > 0 && (
                  <Typography size="tiny" colorScheme="secondary" as="span">
                    {" "}
                    ·{" "}
                  </Typography>
                )}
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

      <div className="flex flex-col gap-[6px]">
        <Typography preset="label" colorScheme="secondary" as="h3">
          AI Projects
        </Typography>
      </div>
      <ul className="grid grid-cols-2 gap-[24px] list-none p-0 m-0">
        {copy.projects.ai.map((p, i) => (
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
            <Typography size="entryLine" colorScheme="secondary" as="span">
              {p.description}
            </Typography>
          </li>
        ))}
      </ul>
    </section>
  );
}
