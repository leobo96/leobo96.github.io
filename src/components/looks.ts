/* Look as a closed set of names (R-no-component-classname). Components take no
   `className`: a call site names a look and this table holds the classes, so no
   class string crosses a component boundary. Look only: colour, border,
   background, shadow, radius, opacity, transition, filter, motion, hover, focus
   and group states. Layout stays in props and text in the Typography roles;
   check:layout holds this file to the same split. */
const LOOK_TABLE = {
  /* page shell */
  skipLink:
    "overflow-hidden clip-hidden focus:overflow-visible focus:rounded-none focus:border-0 focus:border-b focus:border-dotted focus:border-border-subtle focus:bg-surface-page focus:outline-offset-focus focus:clip-none",
  pageGrid: "transition-grid-columns duration-rail ease-out",
  footer:
    "z-footer border-t border-border-subtle bg-surface-page max-rail:border-border-on-dark max-rail:bg-surface-dark max-rail:**:focus-visible:outline-focus-ring-on-dark rail:dark:border-border-on-dark-strong rail:dark:bg-surface-dark print:bg-transparent",
  hero: "border-0 *:not-data-draw:animate-hero-rise child-2:animation-delay-step-1 child-3:animation-delay-step-2 child-4:animation-delay-step-3 child-5:animation-delay-step-4 motion-reduce:*:animate-none print:*:animate-none",
  section:
    "border-0 border-t border-solid border-border-subtle first:border-t-0",
  sectionHeading: "section-heading",
  signatureRule:
    "origin-left animate-rule-draw rounded-2 bg-vivid-once motion-reduce:animate-none print:animate-none",

  /* entries */
  inlineLink: "transition-link duration-ledger ease-out",
  entry:
    "entry border-0 border-t border-dotted border-border-subtle transition-border-top-color duration-ledger ease-out first:border-t-0",
  entryLinked:
    "group/entry hover:border-t-border-hover focus-within:border-t-border-hover",
  entryCompact: "nth-2:border-t-0 max-phone:nth-2:border-t",
  entryTitleNudge:
    "transition-nudge duration-ledger ease-out group-hover/entry:nudge-entry group-focus-within/entry:nudge-entry motion-reduce:group-hover/entry:transform-none motion-reduce:group-focus-within/entry:transform-none",
  entryFigureLink: "entry-figure-link",
  entryFigureFrame:
    "aspect-entry-figure overflow-hidden rounded-none border border-border-subtle",
  entryFigureImage:
    "transform-scale-zoom object-cover filter-cover dark:filter-cover-dark",
  logoColour: "rounded-7 object-contain ring-1",
  logoMono: "rounded-7 object-contain ring-1 filter-logo-mono",

  /* about */
  portraitFrame:
    "aspect-portrait overflow-hidden rounded-4 border border-border-portrait",
  portraitImage: "aspect-portrait object-contain dark:filter-portrait-dark",

  /* letture */
  bookRow:
    "book-row border-0 border-t border-dotted border-border-subtle first:border-t-0",
  bookLeader: "border-0 border-b border-dotted border-border-dots raise-dots",

  /* stack */
  stackGroupRule: "border-0 border-b border-dotted border-border-subtle",
  listNone: "list-none",
  stackItem: "stack-item group/stack",
  stackMark:
    "rounded-9 bg-mark-tile ring-1 ring-mark-ring max-phone:rounded-button max-phone:mark-scale-compact",
  stackMarkGlyph: "opacity-mark-muted mark-glyph",
  stackMarkImage:
    "object-contain opacity-mark filter-mark transition-fade-move duration-ledger ease-out group-hover/stack:transform-scale-lift group-hover/stack:opacity-mark-lit group-focus-within/stack:transform-scale-lift group-focus-within/stack:opacity-mark-lit motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none dark:opacity-mark-dark dark:filter-mark-dark dark:group-hover/stack:opacity-mark-dark-lit dark:group-focus-within/stack:opacity-mark-dark-lit",
  stackName:
    "transition-move-color duration-ledger ease-out group-hover/stack:nudge-stack group-focus-within/stack:nudge-stack motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none",
  inventory:
    "group/details border-0 border-t border-dotted border-border-subtle",
  inventorySummary: "group/sum cursor-pointer list-none details-marker-hidden",
  inventoryRow: "border-0 border-t border-dotted border-border-subtle",

  /* site header */
  toggle: "group cursor-pointer border-0 bg-transparent",
  toggleBar:
    "tablet:border-l tablet:border-dotted tablet:border-border-subtle max-phone:border-l max-phone:border-dotted max-phone:border-border-subtle",
  toggleTrack:
    "rounded-2 border border-toggle-track bg-transparent transition-border-color duration-hover ease-out group-aria-checked:border-toggle-track-on",
  toggleKnob:
    "rounded-1 bg-toggle-knob shadow-knob-edge transition-knob duration-hover ease-out group-aria-checked:translate-x-16 group-aria-checked:bg-toggle-knob-on group-aria-checked:shadow-none",
  toggleLabelBar:
    "max-phone:knob-lead tiny:knob-lead-tight max-phone:before:rounded-1 max-phone:before:bg-toggle-knob max-phone:before:align-knob max-phone:before:shadow-knob-edge max-phone:before:content-empty max-phone:group-aria-checked:before:bg-toggle-knob-on max-phone:group-aria-checked:before:shadow-none",
  rail: "z-rail overflow-x-hidden overflow-y-auto overscroll-contain transition-rail-box duration-rail ease-out rail-short:scrollbar-rail",
  railToggle:
    "cursor-pointer border-0 border-l border-dotted border-border-subtle bg-transparent transition-text-color duration-ledger ease-out rail-collapsed:border-t rail-collapsed:border-l-0",
  railChevron: "raise-chevron",
  railLabel: "border-0 border-t border-dotted border-border-subtle",
  railFoot:
    "border-0 border-t border-dotted border-border-subtle rail-short:z-rail-foot rail-short:bg-surface-page",
  railCue:
    "z-rail-cue cursor-pointer rounded-none border-0 bg-transparent bg-cue-plate transition-text-color duration-ledger ease-out",
  railCueLabel:
    "rail-438:border-0 rail-438:border-t rail-438:border-dotted rail-438:border-border-subtle",
  railTime:
    "border-0 border-t border-dotted border-border-subtle rail-short:border-t-0 rail-short:border-l",
  bar: "z-bar border-0 border-b border-solid border-border-subtle bg-surface-page",
} as const;

export type Look = keyof typeof LOOK_TABLE;

/** A look name, or several composed in order (a conditional one is `false`). */
export type LookProp = Look | readonly (Look | false | null | undefined)[];

/** The classes for a `look` prop. */
export function resolveLook(look: LookProp | undefined): string {
  if (look === undefined) return "";
  const names = typeof look === "string" ? [look] : look;
  return names
    .filter((name): name is Look => Boolean(name))
    .map((name) => LOOK_TABLE[name])
    .join(" ");
}
