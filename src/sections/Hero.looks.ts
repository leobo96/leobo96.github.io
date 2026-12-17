/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

export const heroLook = tv({
  base: "border-0 *:not-data-draw:animate-hero-rise child-2:animation-delay-step-1 child-3:animation-delay-step-2 child-4:animation-delay-step-3 child-5:animation-delay-step-4 motion-reduce:*:animate-none print:*:animate-none",
});
