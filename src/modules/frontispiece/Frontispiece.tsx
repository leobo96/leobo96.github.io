import { cx } from "tailwind-variants/lite";
import { SignatureRule } from "@leobo96/design-system/src/components/SignatureRule";
import {
  Typography,
  typeRole,
} from "@leobo96/design-system/src/components/Typography";
import { useContent } from "#/modules/_shared/lib/content/useContent";

/* The section is the anchor (scroll margin and padding); the div inside it is the
   look: the hero's entrance animates each of its direct children, one beat apart. */
const HERO_ENTRANCE =
  "border-0 *:not-data-draw:animate-hero-rise child-2:animation-delay-step-1 child-3:animation-delay-step-2 child-4:animation-delay-step-3 child-5:animation-delay-step-4 motion-reduce:*:animate-none print:*:animate-none";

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
  return (
    <section
      id="home"
      className="scroll-mt-8 pt-72 pb-56 max-rail:scroll-mt-16 max-rail:pt-48 max-rail:pb-44 max-phone:scroll-mt-40 max-phone:py-40"
      aria-labelledby="home-heading"
    >
      <div className={HERO_ENTRANCE}>
        <span
          className="mb-24 flex flex-col items-start rail:hidden max-phone:mb-16 print:flex"
          aria-hidden="true"
        >
          <Typography preset="signatureMark" as="span">
            {SIGNATURE.mark}
          </Typography>
        </span>
        <SignatureRule intro />
        <span
          className={cx("mt-4", typeRole("signatureNoteBlock"))}
          aria-hidden="true"
        >
          <Typography preset="signatureNote" as="span">
            {SIGNATURE.note}
          </Typography>
        </span>
        <Typography preset="name" as="h1" id="home-heading">
          {HOME.name}
        </Typography>
        <p className={cx("mt-16", typeRole("jobTitleBlock"))}>
          <span>
            {HOME.titleSegments.map((segment, i) => (
              <span key={segment}>
                {i > 0 ? (
                  <span className="hero-stacked:hidden">{" · "}</span>
                ) : null}
                <span
                  className={cx(
                    "hero-stacked:block",
                    typeRole("jobTitleSegment"),
                  )}
                >
                  <Typography preset="jobTitle" as="span">
                    {segment}
                  </Typography>
                </span>
              </span>
            ))}
          </span>
        </p>
        {HOME.lines.map((line) => (
          <p
            key={line}
            className={cx(
              "mt-16 max-w-measure-narrow",
              typeRole("heroLineBlock"),
            )}
          >
            <Typography preset="heroLine" as="span">
              {line}
            </Typography>
          </p>
        ))}
      </div>
    </section>
  );
}
