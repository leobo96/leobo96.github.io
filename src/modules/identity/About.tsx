import type { ReactNode } from "react";
import { Section } from "#/modules/_shared/ui/section/Section";
import { Typography } from "@leobo96/design-system";
import { useContent } from "#/modules/_shared/lib/content/useContent";

const PORTRAIT_FRAME =
  "overflow-hidden rounded-4 border border-border-portrait";
const PORTRAIT_GRADE = "dark:filter-portrait-dark";

/**
 * About: short identity card, portrait as marginal plate. Contact
 * routes are not repeated here — rail (Elsewhere) and footer carry
 * them (adversarial review 12 Dec 2026).
 */
export function Identity() {
  const { ABOUT } = useContent();
  return (
    <Section id="about" heading="About" rhythm="about">
      {(heading: ReactNode) => (
        <div className="grid grid-cols-about areas-about items-center gap-x-44 rail-compact:grid-cols-about-compact rail-compact:gap-x-32 max-phone:grid-cols-fill max-phone:areas-about-phone max-phone:items-start max-phone:gap-y-20 max-phone:pb-0">
          <div className="area-copy max-phone:contents max-phone:heading-inside:area-heading max-phone:heading-inside:mb-0">
            {heading}
            <div className="max-phone:area-copy max-phone:pt-0">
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
          {/* The portrait: the figure places it, the aspect box holds its ratio,
              the frame is its border and corners, the plate its dark-theme
              grade, the image only its size. */}
          <figure className="relative m-0 area-portrait w-size-portrait-fit justify-self-start max-phone:w-size-portrait-fit-phone">
            <div className="relative grid aspect-portrait">
              <div className={PORTRAIT_FRAME}>
                <div className={PORTRAIT_GRADE}>
                  <img
                    className="block aspect-portrait h-auto w-full object-contain"
                    src="/leonardo.jpg"
                    alt="Leonardo Bonaventura"
                    width={480}
                    height={640}
                    fetchPriority="high"
                  />
                </div>
              </div>
            </div>
          </figure>
        </div>
      )}
    </Section>
  );
}
