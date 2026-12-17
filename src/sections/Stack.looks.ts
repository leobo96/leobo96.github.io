/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

/* `glyph` is the text mark (a letter), muted, in place of an image. */
export const stackLook = tv({
  slots: {
    groupRule: "border-0 border-b border-dotted border-border-subtle",
    list: "list-none",
    item: "stack-item group/stack",
    mark: "rounded-9 bg-mark-tile ring-1 ring-mark-ring max-phone:rounded-button max-phone:mark-scale-compact",
    markImage:
      "object-contain opacity-mark filter-mark transition-fade-move duration-ledger ease-out group-hover/stack:transform-scale-lift group-hover/stack:opacity-mark-lit group-focus-within/stack:transform-scale-lift group-focus-within/stack:opacity-mark-lit motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none dark:opacity-mark-dark dark:filter-mark-dark dark:group-hover/stack:opacity-mark-dark-lit dark:group-focus-within/stack:opacity-mark-dark-lit",
    name: "transition-move-color duration-ledger ease-out group-hover/stack:nudge-stack group-focus-within/stack:nudge-stack motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none",
    inventory:
      "group/details border-0 border-t border-dotted border-border-subtle",
    inventorySummary:
      "group/sum cursor-pointer list-none details-marker-hidden",
    inventoryRow: "border-0 border-t border-dotted border-border-subtle",
  },
  variants: {
    glyph: {
      true: { mark: "opacity-mark-muted mark-glyph" },
    },
  },
});
