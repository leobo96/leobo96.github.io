import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";

/**
 * About: short identity card, portrait as marginal plate. Contact
 * routes are not repeated here — rail (Elsewhere) and footer carry
 * them (adversarial review 12 Dec 2026).
 */
export function About() {
  const { ABOUT } = useContent();
  return (
    <Section
      id="about"
      heading="About"
      className="scroll-mt-16 py-64 max-rail:scroll-mt-24 max-phone:scroll-mt-[36px] max-phone:py-48"
    >
      {(heading) => (
        <div className="grid grid-cols-[216px_minmax(0,1fr)] items-center gap-x-44 [grid-template-areas:'portrait_copy'] rail:[@media(max-width:1100px)]:grid-cols-[184px_minmax(0,1fr)] rail:[@media(max-width:1100px)]:gap-x-32 max-phone:grid-cols-[minmax(0,1fr)] max-phone:items-start max-phone:gap-y-20 max-phone:pb-0 max-phone:[grid-template-areas:'heading'_'copy'_'portrait']">
          <div className="[grid-area:copy] max-phone:contents max-phone:[&_.section-heading]:mb-0 max-phone:[&_.section-heading]:[grid-area:heading]">
            {heading}
            <div className="max-phone:pt-0 max-phone:[grid-area:copy]">
              {ABOUT.paragraphs.map((paragraph) => (
                <p
                  className="mb-16 max-w-[36em] last:mb-0"
                  key={paragraph.slice(0, 24)}
                >
                  <Typography preset="body" as="span">
                    {paragraph}
                  </Typography>
                </p>
              ))}
            </div>
          </div>
          <figure className="relative m-0 w-[min(216px,100%)] justify-self-start [grid-area:portrait] max-phone:w-[min(240px,66vw)]">
            <span className="relative block aspect-[3/4] overflow-hidden rounded-[4px] border border-[color-mix(in_oklch,var(--color-text-secondary)_24%,transparent)] dark:border-[color-mix(in_oklch,var(--color-text-secondary)_36%,transparent)]">
              <img
                src="/leonardo.jpg"
                className="block aspect-[3/4] h-auto w-full object-contain dark:[filter:brightness(0.94)_saturate(1.04)_contrast(1.01)]"
                alt="Leonardo Bonaventura"
                width={480}
                height={640}
                fetchPriority="high"
              />
            </span>
          </figure>
        </div>
      )}
    </Section>
  );
}
