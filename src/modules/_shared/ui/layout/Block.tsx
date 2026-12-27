import type { ReactNode } from "react";
import { Typography } from "@leobo96/design-system";

/** One section of the column: heading, at most one line, then the content. No
 * rule above it: the space separates. */
export function Block({
  id,
  heading,
  intro,
  children,
}: {
  id: string;
  heading: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="pt-section-y">
      <Typography as="h2" preset="sectionHeading" id={`${id}-heading`}>
        {heading}
      </Typography>
      {intro ? (
        <div className="mt-16">
          <Typography preset="body" tone="secondary">
            {intro}
          </Typography>
        </div>
      ) : null}
      <div className="mt-32">{children}</div>
    </section>
  );
}
