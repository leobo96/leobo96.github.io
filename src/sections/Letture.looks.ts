/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

export const lettureLook = tv({
  slots: {
    row: "book-row border-0 border-t border-dotted border-border-subtle first:border-t-0",
    leader: "border-0 border-b border-dotted border-border-dots raise-dots",
  },
});
