import type { ReactNode } from "react";
import { Box, type LayoutProps } from "../components/layout/index";
import { Typography } from "../components/Typography";

/* Hairline above every section but the first. `layout` replaces the default
   spacing and anchor offsets whole, so two values never compete for one property. */
const SECTION =
  "border-0 border-t border-solid border-border-subtle first:border-t-0";
const SECTION_LAYOUT: LayoutProps = {
  scrollMt: { base: 8, "max-rail": 16, "max-phone": 40 },
  py: { base: "section-y", print: 32 },
};

type SectionProps = {
  id: string;
  heading: string;
  layout?: LayoutProps;
  children: ReactNode | ((heading: ReactNode) => ReactNode);
};

/**
 * Section shell: the heading is the protagonist of its section —
 * serif, ~30px (adversarial review 12 Dec 2026: the hierarchy was
 * inverted, 14px mono section over 27px entries). No section number:
 * numbering was decoration. Group/category labels inside stay mono
 * and secondary; entry titles sit below the heading at 24px.
 */
export function Section({ id, heading, layout, children }: SectionProps) {
  const headingNode = (
    <Typography
      as="h2"
      preset="sectionHeadingBlock"
      id={`${id}-heading`}
      mb={28}
      className="section-heading"
    >
      <Typography preset="sectionHeading" as="span">
        {heading}
      </Typography>
    </Typography>
  );

  return (
    <Box
      as="section"
      id={id}
      {...(layout ?? SECTION_LAYOUT)}
      className={SECTION}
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
    </Box>
  );
}
