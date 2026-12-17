/* The one table of layout classes. Tailwind reads class names from source text, so
   every class a layout prop can emit is written out here in full; a prop value that
   has no entry for a breakpoint fails typecheck instead of silently emitting nothing.
   Add an entry (and nothing else) to support a new value or breakpoint.

   Shape: PROP = { value: { condition: "class" } }. The condition is the variant prefix
   ("base" for none): breakpoint names (max-rail, max-phone, rail, tablet, narrow, tiny,
   rail-compact, rail-850, rail-short, rail-640, rail-479, rail-438, hero-stacked,
   inventory-compact), state or structure (rail-collapsed, js, print, focus, first, last,
   first-of-type, group-open/details, heading-inside) and their combinations. "*" is every
   direct child. Spacing values are the --spacing-* steps and aliases; sizes are the
   --size-* tokens (w-size-*, h-size-*), never a spacing step. */

export type Condition =
  | "*"
  | "base"
  | "first"
  | "first-of-type"
  | "focus"
  | "focus:max-phone"
  | "focus:max-rail"
  | "group-open/details"
  | "hero-stacked"
  | "inventory-compact"
  | "js"
  | "last"
  | "max-phone"
  | "max-phone:first"
  | "max-phone:heading-inside"
  | "max-phone:last"
  | "max-rail"
  | "narrow"
  | "print"
  | "rail"
  | "rail-438"
  | "rail-438:js"
  | "rail-479"
  | "rail-640"
  | "rail-640:last"
  | "rail-850"
  | "rail-collapsed"
  | "rail-compact"
  | "rail-short"
  | "rail-short:rail-collapsed"
  | "tablet"
  | "tiny";

const SHRINK = {
  0: { "*": "*:shrink-0", base: "shrink-0" },
} as const;

const MR = {
  "-12": { base: "-mr-12" },
} as const;

const MX = {
  "-20": { "max-phone": "max-phone:-mx-20" },
  "-28": { base: "-mx-28" },
  "-4": { base: "-mx-4" },
  0: { base: "mx-0" },
  auto: {
    "focus:max-rail": "focus:max-rail:mx-auto",
    "max-rail": "max-rail:mx-auto",
    base: "mx-auto",
  },
} as const;

const MY = {
  "-12": { base: "-my-12" },
  "-8": { base: "-my-8" },
} as const;

const POSITION = {
  absolute: { base: "absolute" },
  fixed: { base: "fixed" },
  relative: { focus: "focus:relative", base: "relative" },
  sticky: { "rail-short": "rail-short:sticky", base: "sticky" },
} as const;

const AREA = {
  copy: { base: "area-copy", "max-phone": "max-phone:area-copy" },
  heading: {
    "max-phone:heading-inside": "max-phone:heading-inside:area-heading",
  },
  line: { "max-phone": "max-phone:area-line" },
  mark: { "max-phone": "max-phone:area-mark" },
  name: { "max-phone": "max-phone:area-name" },
  portrait: { base: "area-portrait" },
} as const;

const AREAS = {
  about: { base: "areas-about" },
  "about-phone": { "max-phone": "max-phone:areas-about-phone" },
  "stack-phone": { "max-phone": "max-phone:areas-stack-phone" },
} as const;

const DISPLAY = {
  block: {
    base: "block",
    "hero-stacked": "hero-stacked:block",
    "max-phone": "max-phone:block",
    "max-rail": "max-rail:block",
    print: "print:block",
  },
  contents: { "max-phone": "max-phone:contents" },
  flex: {
    base: "flex",
    focus: "focus:flex",
    "max-rail": "max-rail:flex",
    print: "print:flex",
    "rail-collapsed": "rail-collapsed:flex",
  },
  grid: { base: "grid" },
  inline: { "group-open/details": "group-open/details:inline" },
  "inline-block": { base: "inline-block" },
  "inline-flex": {
    base: "inline-flex",
    js: "js:inline-flex",
    "rail-438:js": "rail-438:js:inline-flex",
  },
  none: {
    "group-open/details": "group-open/details:hidden",
    "hero-stacked": "hero-stacked:hidden",
    base: "hidden",
    "inventory-compact": "inventory-compact:hidden",
    "max-phone": "max-phone:hidden",
    "max-rail": "max-rail:hidden",
    print: "print:hidden",
    "rail-collapsed": "rail-collapsed:hidden",
    rail: "rail:hidden",
  },
  /* Important: beats a base display set later in the cascade (the rail's toggles). */
  "none!": {
    print: "print:hidden!",
    "rail-collapsed": "rail-collapsed:hidden!",
  },
} as const;

const BOTTOM = {
  0: { "rail-short": "rail-short:bottom-0" },
  full: { base: "bottom-full" },
} as const;

const COL = {
  1: { base: "col-1" },
  2: { base: "col-2" },
  "span-full": {
    "max-phone:last": "max-phone:last:col-span-full",
    "rail-640": "rail-640:col-span-full",
    "rail-640:last": "rail-640:last:col-span-full",
  },
  start: { base: "col-start-1" },
} as const;

const MT = {
  16: { "max-phone": "max-phone:mt-16", base: "mt-16" },
  2: { base: "mt-2" },
  28: { base: "mt-28" },
  4: { base: "mt-4", "rail-479": "rail-479:mt-4" },
  40: { base: "mt-40" },
  8: {
    "first-of-type": "first-of-type:mt-8",
    focus: "focus:mt-8",
    "max-rail": "max-rail:mt-8",
    base: "mt-8",
  },
  auto: { "rail-collapsed": "rail-collapsed:mt-auto" },
} as const;

const PT = {
  0: {
    "max-phone": "max-phone:pt-0",
    base: "pt-0",
    "rail-short": "rail-short:pt-0",
  },
  12: { "rail-640": "rail-640:pt-12", "rail-850": "rail-850:pt-12" },
  16: { base: "pt-16", "rail-short": "rail-short:pt-16" },
  2: { base: "pt-2" },
  28: { "max-rail": "max-rail:pt-28" },
  32: { "rail-850": "rail-850:pt-32" },
  4: {
    first: "first:pt-4",
    "max-phone:first": "max-phone:first:pt-4",
    "rail-438": "rail-438:pt-4",
    "rail-479": "rail-479:pt-4",
  },
  44: { "max-phone": "max-phone:pt-44" },
  48: { "max-rail": "max-rail:pt-48" },
  56: { base: "pt-56" },
  72: { base: "pt-72" },
  8: {
    base: "pt-8",
    "rail-479": "rail-479:pt-8",
    "rail-640": "rail-640:pt-8",
    "rail-short": "rail-short:pt-8",
  },
} as const;

const DIRECTION = {
  col: {
    base: "flex-col",
    "max-phone": "max-phone:flex-col",
    "rail-collapsed": "rail-collapsed:flex-col",
    "rail-short:rail-collapsed": "rail-short:rail-collapsed:flex-col",
  },
  row: {
    "rail-collapsed": "rail-collapsed:flex-row",
    "rail-short": "rail-short:flex-row",
  },
} as const;

const FLEX = {
  none: {
    base: "flex-none",
    narrow: "narrow:flex-none",
    tablet: "tablet:flex-none",
  },
} as const;

const WRAP = {
  nowrap: { base: "flex-nowrap" },
  wrap: { base: "flex-wrap" },
} as const;

const H = {
  1: { base: "h-size-1" },
  12: { base: "h-size-12" },
  18: { base: "h-size-18" },
  3: { base: "h-size-3" },
  30: { "max-phone": "max-phone:h-size-30" },
  36: { base: "h-size-36" },
  44: { base: "h-size-44" },
  auto: { focus: "focus:h-auto", base: "h-auto" },
  full: { base: "h-full" },
  "rail-height": { base: "h-size-rail-height" },
} as const;

const ALIGN = {
  baseline: { base: "items-baseline" },
  center: {
    focus: "focus:items-center",
    base: "items-center",
    "rail-short": "rail-short:items-center",
  },
  end: { base: "items-end" },
  start: {
    base: "items-start",
    "max-phone": "max-phone:items-start",
    "rail-collapsed": "rail-collapsed:items-start",
    "rail-short:rail-collapsed": "rail-short:rail-collapsed:items-start",
  },
  stretch: { base: "items-stretch" },
} as const;

const W = {
  1: { base: "w-size-1" },
  14: { base: "w-size-14" },
  28: { base: "w-size-28" },
  30: { "max-phone": "max-phone:w-size-30" },
  36: { base: "w-size-36" },
  auto: { "rail-640": "rail-640:w-auto" },
  "content-inset": { "focus:max-rail": "focus:max-rail:w-size-content-inset" },
  "content-inset-phone": {
    "focus:max-phone": "focus:max-phone:w-size-content-inset-phone",
  },
  "content-max": { focus: "focus:w-size-content-max" },
  "entry-figure-fit": { base: "w-size-entry-figure-fit" },
  "entry-figure-fit-phone": {
    "max-phone": "max-phone:w-size-entry-figure-fit-phone",
  },
  fit: { base: "w-fit" },
  full: { base: "w-full" },
  "portrait-fit": { base: "w-size-portrait-fit" },
  "portrait-fit-phone": { "max-phone": "max-phone:w-size-portrait-fit-phone" },
  "rail-width": { base: "w-size-rail-width" },
} as const;

const MINH = {
  44: {
    focus: "focus:min-h-size-44",
    base: "min-h-size-44",
    "rail-850": "rail-850:min-h-size-44",
    "rail-short": "rail-short:min-h-size-44",
  },
  48: { base: "min-h-size-48" },
} as const;

const ML = {
  auto: { tablet: "tablet:ml-auto" },
  "page-margin": { focus: "focus:ml-page-margin" },
} as const;

const PX = {
  12: { narrow: "narrow:px-12", tiny: "tiny:px-12" },
  20: { "max-phone": "max-phone:px-20" },
  24: { "rail-compact": "rail-compact:px-24" },
  28: { base: "px-28" },
  4: { base: "px-4" },
  8: { focus: "focus:px-8" },
} as const;

const GAP = {
  12: {
    base: "gap-12",
    "rail-850": "rail-850:gap-12",
    "rail-collapsed": "rail-collapsed:gap-12",
  },
  16: { base: "gap-16", "rail-short": "rail-short:gap-16" },
  2: { tiny: "tiny:gap-2" },
  20: { base: "gap-20" },
  24: { "rail-850": "rail-850:gap-24", tablet: "tablet:gap-24" },
  28: { "rail-850": "rail-850:gap-28" },
  4: { base: "gap-4", tiny: "tiny:gap-4" },
  40: { base: "gap-40" },
  8: {
    base: "gap-8",
    "max-phone": "max-phone:gap-8",
    "rail-479": "rail-479:gap-8",
    "rail-640": "rail-640:gap-8",
    "rail-short": "rail-short:gap-8",
    "rail-short:rail-collapsed": "rail-short:rail-collapsed:gap-8",
  },
  "page-gap": { base: "gap-page-gap" },
  "rail-stack": { base: "gap-rail-stack" },
} as const;

const GAPX = {
  12: { "rail-640": "rail-640:gap-x-12" },
  16: { base: "gap-x-16", "max-phone": "max-phone:gap-x-16" },
  20: { "max-phone": "max-phone:gap-x-20" },
  28: { base: "gap-x-28", tablet: "tablet:gap-x-28" },
  32: { base: "gap-x-32", "rail-compact": "rail-compact:gap-x-32" },
  4: { tiny: "tiny:gap-x-4" },
  40: { base: "gap-x-40" },
  44: { base: "gap-x-44" },
  8: { "max-phone": "max-phone:gap-x-8", narrow: "narrow:gap-x-8" },
} as const;

const GAPY = {
  2: { base: "gap-y-2", "max-phone": "max-phone:gap-y-2" },
  20: { "max-phone": "max-phone:gap-y-20" },
  4: { base: "gap-y-4" },
} as const;

const COLUMNS = {
  about: { base: "grid-cols-about" },
  "about-compact": { "rail-compact": "rail-compact:grid-cols-about-compact" },
  "book-row": { base: "grid-cols-book-row" },
  "entry-figure": { base: "grid-cols-entry-figure" },
  "entry-figure-phone": {
    "max-phone": "max-phone:grid-cols-entry-figure-phone",
  },
  fill: { base: "grid-cols-fill", "max-phone": "max-phone:grid-cols-fill" },
  halves: {
    base: "grid-cols-halves",
    "max-phone": "max-phone:grid-cols-halves",
    "rail-640": "rail-640:grid-cols-halves",
  },
  inventory: { base: "grid-cols-inventory" },
  page: { base: "grid-cols-page" },
  "stack-link": { base: "grid-cols-stack-link" },
  "stack-link-phone": { "max-phone": "max-phone:grid-cols-stack-link-phone" },
  thirds: { base: "grid-cols-thirds" },
} as const;

const JUSTIFY = {
  between: { base: "justify-between" },
  center: { base: "justify-center" },
  end: { narrow: "narrow:justify-end" },
  start: {
    "rail-collapsed": "rail-collapsed:justify-start",
    tablet: "tablet:justify-start",
  },
} as const;

const JUSTIFYITEMS = {
  start: { base: "justify-items-start" },
} as const;

const JUSTIFYSELF = {
  start: { base: "justify-self-start" },
  stretch: { base: "justify-self-stretch" },
} as const;

const MB = {
  0: {
    last: "last:mb-0",
    "max-phone:heading-inside": "max-phone:heading-inside:mb-0",
    base: "mb-0",
    "rail-640": "rail-640:mb-0",
  },
  12: { base: "mb-12" },
  16: { "max-phone": "max-phone:mb-16", base: "mb-16" },
  2: { base: "mb-2", "rail-short": "rail-short:mb-2" },
  24: { base: "mb-24" },
  28: { base: "mb-28" },
  4: { "max-phone": "max-phone:mb-4", "rail-850": "rail-850:mb-4" },
  8: { base: "mb-8" },
} as const;

const LEFT = {
  2: { base: "left-2" },
  "rail-left": { base: "left-rail-left" },
} as const;

const M = {
  0: { base: "m-0" },
} as const;

const SIZE = {
  mark: { base: "mark-size" },
} as const;

const MAXW = {
  "content-max": { "max-rail": "max-rail:max-w-size-content-max" },
  measure: { base: "max-w-measure" },
  "measure-narrow": { base: "max-w-measure-narrow" },
  "page-bar-max": { "max-rail": "max-rail:max-w-size-page-bar-max" },
  "page-max": { base: "max-w-size-page-max" },
  "page-phone-max": { "max-phone": "max-phone:max-w-size-page-phone-max" },
} as const;

const PB = {
  0: { "max-phone": "max-phone:pb-0", "rail-640": "rail-640:pb-0" },
  12: { "rail-short": "rail-short:pb-12" },
  16: { base: "pb-16" },
  2: { "rail-short": "rail-short:pb-2" },
  20: { "rail-850": "rail-850:pb-20" },
  28: { base: "pb-28" },
  32: { "max-rail": "max-rail:pb-32", base: "pb-32" },
  4: { base: "pb-4", "rail-479": "rail-479:pb-4" },
  44: { "max-rail": "max-rail:pb-44" },
  56: { base: "pb-56" },
  8: { base: "pb-8", "rail-640": "rail-640:pb-8" },
} as const;

const PL = {
  0: { base: "pl-0" },
  12: { base: "pl-12" },
  16: { "max-phone": "max-phone:pl-16" },
  20: { tablet: "tablet:pl-20" },
  8: {
    narrow: "narrow:pl-8",
    "rail-short": "rail-short:pl-8",
    tiny: "tiny:pl-8",
  },
} as const;

const PY = {
  0: { base: "py-0" },
  12: { base: "py-12" },
  16: { "max-phone": "max-phone:py-16", base: "py-16" },
  32: { print: "print:py-32" },
  40: { "max-phone": "max-phone:py-40" },
  44: { "max-phone": "max-phone:py-44" },
  48: { "max-phone": "max-phone:py-48" },
  56: { base: "py-56" },
  64: { base: "py-64" },
  8: { "max-phone": "max-phone:py-8", base: "py-8" },
  "section-y": { base: "py-section-y" },
} as const;

const SCROLLMT = {
  16: { "max-rail": "max-rail:scroll-mt-16", base: "scroll-mt-16" },
  24: { "max-rail": "max-rail:scroll-mt-24", base: "scroll-mt-24" },
  32: { "max-rail": "max-rail:scroll-mt-32" },
  40: { "max-phone": "max-phone:scroll-mt-40" },
  8: { base: "scroll-mt-8" },
} as const;

const ALIGNSELF = {
  center: {
    "max-phone": "max-phone:self-center",
    "rail-short": "rail-short:self-center",
  },
  start: { base: "self-start" },
} as const;

const P = {
  0: {
    "max-rail": "max-rail:p-0",
    "rail-collapsed": "rail-collapsed:p-0",
    "rail-short": "rail-short:p-0",
  },
} as const;

const MINW = {
  0: {
    base: "min-w-size-0",
    narrow: "narrow:min-w-size-0",
    "rail-collapsed": "rail-collapsed:min-w-size-0",
    tiny: "tiny:min-w-size-0",
  },
  44: { base: "min-w-size-44" },
  56: { "rail-collapsed": "rail-collapsed:min-w-size-56" },
  "toggle-label": { base: "min-w-size-toggle-label" },
} as const;

const PR = {
  0: { base: "pr-0", tablet: "tablet:pr-0" },
  12: { base: "pr-12" },
  2: { base: "pr-2" },
  8: { base: "pr-8" },
} as const;

const SCROLLPB = {
  64: { "rail-short": "rail-short:scroll-pb-64" },
} as const;

const RIGHT = {
  0: { base: "right-0" },
} as const;

const ROW = {
  1: { base: "row-1" },
} as const;

const TOP = {
  0: { base: "top-0" },
  2: { base: "top-2" },
} as const;

export const LAYOUT_TABLES = {
  display: DISPLAY,
  direction: DIRECTION,
  wrap: WRAP,
  flex: FLEX,
  flexShrink: SHRINK,
  align: ALIGN,
  justify: JUSTIFY,
  alignSelf: ALIGNSELF,
  justifySelf: JUSTIFYSELF,
  justifyItems: JUSTIFYITEMS,
  gap: GAP,
  gapX: GAPX,
  gapY: GAPY,
  p: P,
  px: PX,
  py: PY,
  pt: PT,
  pr: PR,
  pb: PB,
  pl: PL,
  m: M,
  mx: MX,
  my: MY,
  mt: MT,
  mr: MR,
  mb: MB,
  ml: ML,
  position: POSITION,
  top: TOP,
  right: RIGHT,
  bottom: BOTTOM,
  left: LEFT,
  w: W,
  h: H,
  minW: MINW,
  minH: MINH,
  maxW: MAXW,
  size: SIZE,
  scrollMt: SCROLLMT,
  scrollPb: SCROLLPB,
  columns: COLUMNS,
  areas: AREAS,
  area: AREA,
  col: COL,
  row: ROW,
} as const;
