import type { ReactNode } from "react";
import { Typography } from "../components/Typography";

/* Hairline above every section but the first. `className` replaces the default
   spacing and anchor offsets whole, so two utilities never compete for one property. */
const SECTION =
  "border-0 border-t border-solid border-border-subtle first:border-t-0";
const SECTION_SPACING =
  "scroll-mt-8 py-[var(--space-section-y)] max-rail:scroll-mt-16 max-phone:scroll-mt-[36px] print:py-32";

type SectionProps = {
  id: string;
  heading: string;
  className?: string;
  children: ReactNode | ((heading: ReactNode) => ReactNode);
};

/**
 * Section shell: the heading is the protagonist of its section —
 * serif, ~30px (adversarial review 12 Dec 2026: the hierarchy was
 * inverted, 14px mono section over 27px entries). No section number:
 * numbering was decoration. Group/category labels inside stay mono
 * and secondary; entry titles sit below the heading at 24px.
 */
export function Section({ id, heading, className, children }: SectionProps) {
  const headingNode = (
    <h2
      id={`${id}-heading`}
      className="section-heading mb-28 font-serif text-sectionHeading text-text-primary"
    >
      <Typography preset="sectionHeading" as="span">
        {heading}
      </Typography>
    </h2>
  );

  return (
    <section
      id={id}
      className={`${SECTION} ${className ?? SECTION_SPACING}`}
      aria-labelledby={`${id}-heading`}
    >
      {typeof children === "function" ? (
        children(headingNode)
      ) : (
        <>
          {headingNode}
          {children}
        </>
      )}
    </section>
  );
}
