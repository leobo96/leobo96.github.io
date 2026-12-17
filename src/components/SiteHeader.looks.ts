/* Look only (R-no-component-classname, R-variants-tailwind-variants): colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus and
   group states. Layout stays in the Box props and text in the Typography roles;
   check:layout holds this file to the same split. Lite entry: no conflict merging. */
import { tv } from "tailwind-variants/lite";

/* The theme toggle: `bar` is the one in the top bar, not the rail. */
export const toggleLook = tv({
  slots: {
    base: "group cursor-pointer border-0 bg-transparent",
    track:
      "rounded-2 border border-toggle-track bg-transparent transition-border-color duration-hover ease-out group-aria-checked:border-toggle-track-on",
    knob: "rounded-1 bg-toggle-knob shadow-knob-edge transition-knob duration-hover ease-out group-aria-checked:translate-x-16 group-aria-checked:bg-toggle-knob-on group-aria-checked:shadow-none",
    label: "",
  },
  variants: {
    bar: {
      true: {
        base: "tablet:border-l tablet:border-dotted tablet:border-border-subtle max-phone:border-l max-phone:border-dotted max-phone:border-border-subtle",
        label:
          "max-phone:knob-lead tiny:knob-lead-tight max-phone:before:rounded-1 max-phone:before:bg-toggle-knob max-phone:before:align-knob max-phone:before:shadow-knob-edge max-phone:before:content-empty max-phone:group-aria-checked:before:bg-toggle-knob-on max-phone:group-aria-checked:before:shadow-none",
      },
    },
  },
});

export const railLook = tv({
  slots: {
    base: "z-rail overflow-x-hidden overflow-y-auto overscroll-contain transition-rail-box duration-rail ease-out rail-short:scrollbar-rail",
    toggle:
      "cursor-pointer border-0 border-l border-dotted border-border-subtle bg-transparent transition-text-color duration-ledger ease-out rail-collapsed:border-t rail-collapsed:border-l-0",
    chevron: "raise-chevron",
    label: "border-0 border-t border-dotted border-border-subtle",
    foot: "border-0 border-t border-dotted border-border-subtle rail-short:z-rail-foot rail-short:bg-surface-page",
    cue: "z-rail-cue cursor-pointer rounded-none border-0 bg-transparent bg-cue-plate transition-text-color duration-ledger ease-out",
    cueLabel:
      "rail-438:border-0 rail-438:border-t rail-438:border-dotted rail-438:border-border-subtle",
    time: "border-0 border-t border-dotted border-border-subtle rail-short:border-t-0 rail-short:border-l",
  },
});

export const barLook = tv({
  base: "z-bar border-0 border-b border-solid border-border-subtle bg-surface-page",
});
