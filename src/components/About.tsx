import { copy } from "../copy";
import { ExternalLink } from "./ExternalLink";
import { Typography } from "./Typography";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-[72px]"
      aria-labelledby="about-heading"
    >
      <Typography
        preset="section"
        colorScheme="secondary"
        as="h2"
        id="about-heading"
      >
        <Typography
          size="label"
          weight="bold"
          colorScheme="accent"
          as="span"
          aria-hidden="true"
        >
          {copy.about.sectionNum}
        </Typography>
        {" — "}
        {copy.about.sectionTitle}
      </Typography>
      <div className="grid grid-cols-[420px_1fr] gap-[64px] items-start">
        <figure className="m-0">
          <img
            src="/assets/leonardo.jpg"
            alt="Leonardo Bonaventura"
            width={480}
            height={640}
            loading="lazy"
            className="w-full h-auto block rounded-card"
          />
        </figure>
        <div className="about-text">
          <div className="flex gap-[32px] mb-[24px]">
            <div className="flex-1 flex flex-col gap-[14px]">
              {copy.about.professionLines.map((line) => (
                <Typography preset="body" as="p" key={line}>
                  {line}
                </Typography>
              ))}
            </div>
            <div className="flex-1 flex flex-col gap-[14px]">
              {copy.about.personalLines.map((line) => (
                <Typography preset="body" as="p" key={line}>
                  {line}
                </Typography>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-[8px] flex-wrap">
            {copy.about.external.map((l) => (
              <span key={l.href}>
                <ExternalLink href={l.href}>{l.label}</ExternalLink>
                <Typography size="tiny" colorScheme="secondary" as="span">
                  ·
                </Typography>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
