import type { ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants/lite";
import { Typography } from "@leobo96/design-system/src/components/Typography";

/* One section: the anchor (`section`, carrying the id, the scroll margin and the
   aria label), the hairline rule above it, and the padded body. Each is its own
   element so no class string mixes layout and look. `rhythm` is the section's
   vertical spacing and anchor offset: the default, or the one About, Notes and
   Letture each keep. Lite entry: no conflict merging. */
const section = tv({
  slots: {
    anchor: "",
    rule: "border-0 border-t border-solid border-border-subtle",
    body: "",
  },
  variants: {
    rhythm: {
      default: {
        anchor: "scroll-mt-8 max-phone:scroll-mt-40 max-rail:scroll-mt-16",
        body: "py-section-y print:py-32",
      },
      about: {
        anchor: "scroll-mt-16 max-phone:scroll-mt-40 max-rail:scroll-mt-24",
        body: "py-64 max-phone:py-48",
      },
      notes: {
        anchor: "scroll-mt-24 max-phone:scroll-mt-40 max-rail:scroll-mt-32",
        body: "py-56 max-phone:py-44",
      },
      letture: {
        anchor: "scroll-mt-24 max-phone:scroll-mt-40 max-rail:scroll-mt-32",
        body: "pt-56 pb-28 max-phone:pt-44",
      },
    },
  },
  defaultVariants: { rhythm: "default" },
});

export type SectionRhythm = VariantProps<typeof section>["rhythm"];

type SectionProps = VariantProps<typeof section> & {
  id: string;
  heading: string;
  children: ReactNode | ((heading: ReactNode) => ReactNode);
};

/**
 * Section shell: the heading is the protagonist of its section —
 * serif, ~30px (adversarial review 12 Dec 2026: the hierarchy was
 * inverted, 14px mono section over 27px entries). No section number:
 * numbering was decoration. Group/category labels inside stay mono
 * and secondary; entry titles sit below the heading at 24px.
 */
export function Section({ id, heading, rhythm, children }: SectionProps) {
  const { anchor, rule, body } = section({ rhythm });
  const headingNode = (
    <div className="mb-28 section-heading">
      <Typography as="h2" preset="sectionHeadingBlock" id={`${id}-heading`}>
        <Typography preset="sectionHeading" as="span">
          {heading}
        </Typography>
      </Typography>
    </div>
  );

  return (
    <section id={id} className={anchor()} aria-labelledby={`${id}-heading`}>
      <div className={rule()}>
        <div className={body()}>
          {typeof children === "function" ? (
            children(headingNode)
          ) : (
            <>
              {headingNode}
              {children}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
