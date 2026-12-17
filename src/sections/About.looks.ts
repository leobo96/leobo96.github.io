/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

export const aboutLook = tv({
  slots: {
    portraitFrame:
      "aspect-portrait overflow-hidden rounded-4 border border-border-portrait",
    portraitImage: "aspect-portrait object-contain dark:filter-portrait-dark",
  },
});
