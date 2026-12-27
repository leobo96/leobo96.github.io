import { Card, CardGrid, Typography } from "@leobo96/design-system";
import { Glyph } from "#/modules/_shared/ui/icons/Glyph";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

const PORTRAIT_FRAME =
  "overflow-hidden rounded-8 border border-border-portrait";
const PORTRAIT_GRADE = "dark:filter-portrait-dark";

/**
 * About: one line, the portrait and the studies as flat cards. From 641px the
 * portrait sits beside the text; on a phone it comes between text and cards.
 */
export function Identity() {
  const { about } = useContent();
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="-mx-20 phone:-mx-32 rail:mx-0">
        <div className="border-0 border-t border-solid border-border-subtle">
          <div className="px-20 py-section-y phone:px-32 rail:px-0">
            <div className="grid grid-cols-fill areas-identity-phone gap-y-24 phone:grid-cols-about phone:grid-rows-identity phone:areas-identity phone:gap-x-44">
              <div className="area-copy">
                <Typography as="h2" preset="sectionHeading" id="about-heading">
                  {about.heading}
                </Typography>
                <div className="mt-16 max-w-measure">
                  <Typography preset="body">{about.intro}</Typography>
                </div>
              </div>
              <figure className="m-0 area-portrait w-size-portrait-fit-phone justify-self-center phone:w-size-portrait-fit phone:self-start phone:justify-self-start">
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
              </figure>
              <div className="area-cards">
                <CardGrid columns={2} variant="flat">
                  {about.studies.map((study) => (
                    <Card
                      key={study.glyph}
                      variant="flat"
                      icon={<Glyph name={study.glyph} />}
                      title={study.title}
                      meta={study.meta}
                    />
                  ))}
                </CardGrid>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
