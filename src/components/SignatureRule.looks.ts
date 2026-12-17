/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

export const signatureRuleLook = tv({
  base: "origin-left animate-rule-draw rounded-2 bg-vivid-once motion-reduce:animate-none print:animate-none",
});
