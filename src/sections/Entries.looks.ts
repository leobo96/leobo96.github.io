/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

/* `linked` is an entry with an href (group hover and the title nudge), `compact` the
   dense list row, `mono` the greyscale logo. */
export const entryLook = tv({
  slots: {
    base: "entry border-0 border-t border-dotted border-border-subtle transition-border-top-color duration-ledger ease-out first:border-t-0",
    title: "",
    link: "transition-link duration-ledger ease-out",
    figureLink: "entry-figure-link",
    figureFrame:
      "aspect-entry-figure overflow-hidden rounded-none border border-border-subtle",
    figureImage:
      "transform-scale-zoom object-cover filter-cover dark:filter-cover-dark",
    logo: "rounded-7 object-contain ring-1",
  },
  variants: {
    linked: {
      true: {
        base: "group/entry hover:border-t-border-hover focus-within:border-t-border-hover",
        title:
          "transition-nudge duration-ledger ease-out group-hover/entry:nudge-entry group-focus-within/entry:nudge-entry motion-reduce:group-hover/entry:transform-none motion-reduce:group-focus-within/entry:transform-none",
      },
    },
    compact: {
      true: { base: "nth-2:border-t-0 max-phone:nth-2:border-t" },
    },
    mono: {
      true: { logo: "filter-logo-mono" },
    },
  },
});
