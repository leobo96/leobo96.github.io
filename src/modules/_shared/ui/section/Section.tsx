import type { ComponentProps } from "react";
import { Section as LibrarySection } from "@leobo96/design-system/src/components/Section/Section";

/* The library Section owns the shell and the rhythms. The rail layout is site-only,
   so its scroll margin lives on a wrapper that targets the section inside. */
const railAnchor = (rhythm: SectionRhythm) => {
  if (rhythm === "about") return "max-rail:section-child:scroll-mt-24";
  if (rhythm === "notes" || rhythm === "letture")
    return "max-rail:section-child:scroll-mt-32";
  return "max-rail:section-child:scroll-mt-16";
};

export type SectionRhythm = ComponentProps<typeof LibrarySection>["rhythm"];

export function Section(props: ComponentProps<typeof LibrarySection>) {
  return (
    <div className={railAnchor(props.rhythm)}>
      <LibrarySection {...props} />
    </div>
  );
}
