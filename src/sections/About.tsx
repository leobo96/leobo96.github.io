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
      className="scroll-mt-16 py-64 max-rail:scroll-mt-24 max-phone:scroll-mt-anchor-offset max-phone:py-48"
    >
      {(heading) => (
        <div className="grid grid-cols-about items-center gap-x-44 areas-about rail-compact:grid-cols-about-compact rail-compact:gap-x-32 max-phone:grid-cols-fill max-phone:items-start max-phone:gap-y-20 max-phone:pb-0 max-phone:areas-about-phone">
          <div className="area-copy max-phone:contents max-phone:heading-inside:mb-0 max-phone:heading-inside:area-heading">
            {heading}
            <div className="max-phone:pt-0 max-phone:area-copy">
              {ABOUT.paragraphs.map((paragraph) => (
                <p
                  className="mb-16 max-w-measure last:mb-0"
                  key={paragraph.slice(0, 24)}
                >
                  <Typography preset="body" as="span">
                    {paragraph}
                  </Typography>
                </p>
              ))}
            </div>
          </div>
          <figure className="relative m-0 w-size-portrait-fit justify-self-start area-portrait max-phone:w-size-portrait-fit-phone">
            <span className="relative block aspect-portrait overflow-hidden rounded-4 border border-border-portrait">
              <img
                src="/leonardo.jpg"
                className="block aspect-portrait h-auto w-full object-contain dark:filter-portrait-dark"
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
