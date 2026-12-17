/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

export const shellLook = tv({
  slots: {
    skipLink:
      "overflow-hidden clip-hidden focus:overflow-visible focus:rounded-none focus:border-0 focus:border-b focus:border-dotted focus:border-border-subtle focus:bg-surface-page focus:outline-offset-focus focus:clip-none",
    pageGrid: "transition-grid-columns duration-rail ease-out",
    footer:
      "z-footer border-t border-border-subtle bg-surface-page max-rail:border-border-on-dark max-rail:bg-surface-dark max-rail:**:focus-visible:outline-focus-ring-on-dark rail:dark:border-border-on-dark-strong rail:dark:bg-surface-dark print:bg-transparent",
  },
});
