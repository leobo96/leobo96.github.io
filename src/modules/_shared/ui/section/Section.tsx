import type { ComponentProps, ReactNode } from "react";
import { Section as LibrarySection } from "@leobo96/design-system";

/* The library Section owns the shell and the rhythms. The rail layout is site-only,
   so its scroll margin lives on a wrapper that targets the section inside. The
   site's custom rhythms (about, notes, letture) are not in the library's tv()
   variant map, so they are consumed here for scroll-margin only and never
   reach LibrarySection's rhythm prop. */
type SiteRhythm = "about" | "notes" | "letture";

export const railAnchor = (rhythm?: string | undefined) => {
  if (rhythm === "about") return "max-rail:section-child:scroll-mt-24";
  if (rhythm === "notes" || rhythm === "letture")
    return "max-rail:section-child:scroll-mt-32";
  return "max-rail:section-child:scroll-mt-16";
};

export type SectionRhythm = ComponentProps<typeof LibrarySection>["rhythm"];

type SectionProps = Omit<
  ComponentProps<typeof LibrarySection>,
  "rhythm" | "children"
> & {
  id: string;
  heading: string;
  rhythm?: SiteRhythm | SectionRhythm | undefined;
  children?: ReactNode | ((heading: ReactNode) => ReactNode);
};

export function Section({ rhythm, children, ...props }: SectionProps) {
  return (
    <div className={railAnchor(rhythm)}>
      <LibrarySection {...props} rhythm={rhythm as SectionRhythm | undefined}>
        {children}
      </LibrarySection>
    </div>
  );
}
