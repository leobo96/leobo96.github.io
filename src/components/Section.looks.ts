/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

export const sectionLook = tv({
  slots: {
    base: "border-0 border-t border-solid border-border-subtle first:border-t-0",
    heading: "section-heading",
  },
});
