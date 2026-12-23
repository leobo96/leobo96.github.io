import { cx } from "tailwind-variants/lite";
import {
  SignatureRule,
  Typography,
  heroChild,
  heroContainer,
  motionReduced,
  Reveal,
} from "@leobo96/design-system";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/* The section is the anchor (scroll margin and padding); the div inside it is the
   look: the hero's entrance animates each of its direct children, one beat apart,
   through `motion` (src/modules/_shared/lib/motion.ts) instead of CSS keyframes. */
const HERO_ENTRANCE = "border-0";

/**
 * Home frontispiece: LB signature (mark, magenta rule, "notes, late")
 * over the name at ≤1024px, where the rail is absent; on desktop the
 * sticky rail carries the signature as running head and the hero copy
 * steps aside — one signature per screen (review-cento N-01). Then the
 * exact job title as subtitle under the name, in two nowrap segments
 * joined by a middot span that drops when they stack on a phone
 * (review87), and one line.
 */
export function Frontispiece() {
  const { HOME, SIGNATURE } = useContent();
  const reduced = motionReduced();
  const childInitial = reduced ? "visible" : "hidden";
  return (
    <section
      id="home"
      className="scroll-mt-8 pt-72 pb-56 max-rail:scroll-mt-16 max-rail:pt-48 max-rail:pb-44 max-phone:scroll-mt-40 max-phone:py-40"
      aria-labelledby="home-heading"
    >
      <div className={HERO_ENTRANCE}>
        <Reveal
          as="div"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          <Reveal
            as="span"
            className="mb-24 flex flex-col items-start rail:hidden max-phone:mb-16 print:flex"
            aria-hidden="true"
            variants={heroChild}
            initial={childInitial}
            animate="visible"
          >
            <Typography preset="sectionHeading" as="span">
              {SIGNATURE.mark}
            </Typography>
          </Reveal>
          <Reveal
            as="span"
            className={cx("rail:hidden")}
            variants={heroChild}
            initial={childInitial}
            animate="visible"
          >
            <SignatureRule intro />
          </Reveal>
          <Reveal
            as="span"
            className="mt-4 rail:hidden"
            aria-hidden="true"
            variants={heroChild}
            initial={childInitial}
            animate="visible"
          >
            <Typography preset="regular" as="span">
              {SIGNATURE.note}
            </Typography>
          </Reveal>
          <Reveal
            as="h1"
            id="home-heading"
            variants={heroChild}
            initial={childInitial}
            animate="visible"
          >
            <Typography preset="name" as="span">
              {HOME.name}
            </Typography>
          </Reveal>
          <Reveal
            as="p"
            className="mt-16"
            variants={heroChild}
            initial={childInitial}
            animate="visible"
          >
            <span>
              {HOME.titleSegments.map((segment, i) => (
                <span key={segment}>
                  {i > 0 ? (
                    <span className="hero-stacked:hidden">{" · "}</span>
                  ) : null}
                  <span className={cx("hero-stacked:block")}>
                    <Typography preset="jobTitle" as="span">
                      {segment}
                    </Typography>
                  </span>
                </span>
              ))}
            </span>
          </Reveal>
          {HOME.lines.map((line) => (
            <Reveal
              as="p"
              key={line}
              className="mt-16 max-w-measure-narrow"
              variants={heroChild}
              initial={childInitial}
              animate="visible"
            >
              <span className="font-serif text-heroLine text-text-secondary max-phone:text-heroLine-phone">
                {line}
              </span>
            </Reveal>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
