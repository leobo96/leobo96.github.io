/* The one recipe of layout classes (tailwind-variants). Tailwind reads class names from source text, so
   every class a layout prop can emit is written out here in full; a prop value that
   has no entry for a breakpoint fails typecheck instead of silently emitting nothing.
   Add an entry (and nothing else) to support a new value or breakpoint.

   Shape: one variant per prop and condition, "prop" for the base and "prop@condition" for
   a variant prefix, each { value: "class" }. The condition is the variant prefix: breakpoint names (max-rail, max-phone, rail, tablet, narrow, tiny,
   rail-compact, rail-850, rail-short, rail-640, rail-479, rail-438, hero-stacked,
   inventory-compact), state or structure (rail-collapsed, js, print, focus, first, last,
   first-of-type, group-open/details, heading-inside) and their combinations. "*" is every
   direct child. Spacing values are the --spacing-* steps and aliases; sizes are the
   --size-* tokens (w-size-*, h-size-*), never a spacing step. */

import { tv } from "tailwind-variants/lite";

/* Lite entry: no conflict merging. The theme resets Tailwind's defaults and adds
   custom utilities and variants, and a layout class never competes with another. */
export const LAYOUT_VARIANTS = {
  display: {
    block: "block",
    flex: "flex",
    grid: "grid",
    "inline-block": "inline-block",
    "inline-flex": "inline-flex",
    none: "hidden",
  },
  "display@focus": {
    flex: "focus:flex",
  },
  "display@group-open/details": {
    inline: "group-open/details:inline",
    none: "group-open/details:hidden",
  },
  "display@hero-stacked": {
    block: "hero-stacked:block",
    none: "hero-stacked:hidden",
  },
  "display@inventory-compact": {
    none: "inventory-compact:hidden",
  },
  "display@js": {
    "inline-flex": "js:inline-flex",
  },
  "display@max-phone": {
    block: "max-phone:block",
    contents: "max-phone:contents",
    none: "max-phone:hidden",
  },
  "display@max-rail": {
    block: "max-rail:block",
    flex: "max-rail:flex",
    none: "max-rail:hidden",
  },
  "display@print": {
    block: "print:block",
    flex: "print:flex",
    none: "print:hidden",
    "none!": "print:hidden!",
  },
  "display@rail": {
    none: "rail:hidden",
  },
  "display@rail-438:js": {
    "inline-flex": "rail-438:js:inline-flex",
  },
  "display@rail-collapsed": {
    flex: "rail-collapsed:flex",
    none: "rail-collapsed:hidden",
    "none!": "rail-collapsed:hidden!",
  },
  direction: {
    col: "flex-col",
  },
  "direction@max-phone": {
    col: "max-phone:flex-col",
  },
  "direction@rail-collapsed": {
    col: "rail-collapsed:flex-col",
    row: "rail-collapsed:flex-row",
  },
  "direction@rail-short": {
    row: "rail-short:flex-row",
  },
  "direction@rail-short:rail-collapsed": {
    col: "rail-short:rail-collapsed:flex-col",
  },
  wrap: {
    nowrap: "flex-nowrap",
    wrap: "flex-wrap",
  },
  flex: {
    none: "flex-none",
  },
  "flex@narrow": {
    none: "narrow:flex-none",
  },
  "flex@tablet": {
    none: "tablet:flex-none",
  },
  flexShrink: {
    0: "shrink-0",
  },
  "flexShrink@*": {
    0: "*:shrink-0",
  },
  align: {
    baseline: "items-baseline",
    center: "items-center",
    end: "items-end",
    start: "items-start",
    stretch: "items-stretch",
  },
  "align@focus": {
    center: "focus:items-center",
  },
  "align@max-phone": {
    start: "max-phone:items-start",
  },
  "align@rail-collapsed": {
    start: "rail-collapsed:items-start",
  },
  "align@rail-short": {
    center: "rail-short:items-center",
  },
  "align@rail-short:rail-collapsed": {
    start: "rail-short:rail-collapsed:items-start",
  },
  justify: {
    between: "justify-between",
    center: "justify-center",
  },
  "justify@narrow": {
    end: "narrow:justify-end",
  },
  "justify@rail-collapsed": {
    start: "rail-collapsed:justify-start",
  },
  "justify@tablet": {
    start: "tablet:justify-start",
  },
  alignSelf: {
    start: "self-start",
  },
  "alignSelf@max-phone": {
    center: "max-phone:self-center",
  },
  "alignSelf@rail-short": {
    center: "rail-short:self-center",
  },
  justifySelf: {
    start: "justify-self-start",
    stretch: "justify-self-stretch",
  },
  justifyItems: {
    start: "justify-items-start",
  },
  gap: {
    4: "gap-4",
    8: "gap-8",
    12: "gap-12",
    16: "gap-16",
    20: "gap-20",
    40: "gap-40",
    "page-gap": "gap-page-gap",
    "rail-stack": "gap-rail-stack",
  },
  "gap@max-phone": {
    8: "max-phone:gap-8",
  },
  "gap@rail-479": {
    8: "rail-479:gap-8",
  },
  "gap@rail-640": {
    8: "rail-640:gap-8",
  },
  "gap@rail-850": {
    12: "rail-850:gap-12",
    24: "rail-850:gap-24",
    28: "rail-850:gap-28",
  },
  "gap@rail-collapsed": {
    12: "rail-collapsed:gap-12",
  },
  "gap@rail-short": {
    8: "rail-short:gap-8",
    16: "rail-short:gap-16",
  },
  "gap@rail-short:rail-collapsed": {
    8: "rail-short:rail-collapsed:gap-8",
  },
  "gap@tablet": {
    24: "tablet:gap-24",
  },
  "gap@tiny": {
    2: "tiny:gap-2",
    4: "tiny:gap-4",
  },
  gapX: {
    16: "gap-x-16",
    28: "gap-x-28",
    32: "gap-x-32",
    40: "gap-x-40",
    44: "gap-x-44",
  },
  "gapX@max-phone": {
    8: "max-phone:gap-x-8",
    16: "max-phone:gap-x-16",
    20: "max-phone:gap-x-20",
  },
  "gapX@narrow": {
    8: "narrow:gap-x-8",
  },
  "gapX@rail-640": {
    12: "rail-640:gap-x-12",
  },
  "gapX@rail-compact": {
    32: "rail-compact:gap-x-32",
  },
  "gapX@tablet": {
    28: "tablet:gap-x-28",
  },
  "gapX@tiny": {
    4: "tiny:gap-x-4",
  },
  gapY: {
    2: "gap-y-2",
    4: "gap-y-4",
  },
  "gapY@max-phone": {
    2: "max-phone:gap-y-2",
    20: "max-phone:gap-y-20",
  },
  "p@max-rail": {
    0: "max-rail:p-0",
  },
  "p@rail-collapsed": {
    0: "rail-collapsed:p-0",
  },
  "p@rail-short": {
    0: "rail-short:p-0",
  },
  px: {
    4: "px-4",
    28: "px-28",
  },
  "px@focus": {
    8: "focus:px-8",
  },
  "px@max-phone": {
    20: "max-phone:px-20",
  },
  "px@narrow": {
    12: "narrow:px-12",
  },
  "px@rail-compact": {
    24: "rail-compact:px-24",
  },
  "px@tiny": {
    12: "tiny:px-12",
  },
  py: {
    0: "py-0",
    8: "py-8",
    12: "py-12",
    16: "py-16",
    56: "py-56",
    64: "py-64",
    "section-y": "py-section-y",
  },
  "py@max-phone": {
    8: "max-phone:py-8",
    16: "max-phone:py-16",
    40: "max-phone:py-40",
    44: "max-phone:py-44",
    48: "max-phone:py-48",
  },
  "py@print": {
    32: "print:py-32",
  },
  pt: {
    0: "pt-0",
    2: "pt-2",
    8: "pt-8",
    16: "pt-16",
    56: "pt-56",
    72: "pt-72",
  },
  "pt@first": {
    4: "first:pt-4",
  },
  "pt@max-phone": {
    0: "max-phone:pt-0",
    44: "max-phone:pt-44",
  },
  "pt@max-phone:first": {
    4: "max-phone:first:pt-4",
  },
  "pt@max-rail": {
    28: "max-rail:pt-28",
    48: "max-rail:pt-48",
  },
  "pt@rail-438": {
    4: "rail-438:pt-4",
  },
  "pt@rail-479": {
    4: "rail-479:pt-4",
    8: "rail-479:pt-8",
  },
  "pt@rail-640": {
    8: "rail-640:pt-8",
    12: "rail-640:pt-12",
  },
  "pt@rail-850": {
    12: "rail-850:pt-12",
    32: "rail-850:pt-32",
  },
  "pt@rail-short": {
    0: "rail-short:pt-0",
    8: "rail-short:pt-8",
    16: "rail-short:pt-16",
  },
  pr: {
    0: "pr-0",
    2: "pr-2",
    8: "pr-8",
    12: "pr-12",
  },
  "pr@tablet": {
    0: "tablet:pr-0",
  },
  pb: {
    4: "pb-4",
    8: "pb-8",
    16: "pb-16",
    28: "pb-28",
    32: "pb-32",
    56: "pb-56",
  },
  "pb@max-phone": {
    0: "max-phone:pb-0",
  },
  "pb@max-rail": {
    32: "max-rail:pb-32",
    44: "max-rail:pb-44",
  },
  "pb@rail-479": {
    4: "rail-479:pb-4",
  },
  "pb@rail-640": {
    0: "rail-640:pb-0",
    8: "rail-640:pb-8",
  },
  "pb@rail-850": {
    20: "rail-850:pb-20",
  },
  "pb@rail-short": {
    2: "rail-short:pb-2",
    12: "rail-short:pb-12",
  },
  pl: {
    0: "pl-0",
    12: "pl-12",
  },
  "pl@max-phone": {
    16: "max-phone:pl-16",
  },
  "pl@narrow": {
    8: "narrow:pl-8",
  },
  "pl@rail-short": {
    8: "rail-short:pl-8",
  },
  "pl@tablet": {
    20: "tablet:pl-20",
  },
  "pl@tiny": {
    8: "tiny:pl-8",
  },
  m: {
    0: "m-0",
  },
  mx: {
    0: "mx-0",
    "-28": "-mx-28",
    "-4": "-mx-4",
    auto: "mx-auto",
  },
  "mx@focus:max-rail": {
    auto: "focus:max-rail:mx-auto",
  },
  "mx@max-phone": {
    "-20": "max-phone:-mx-20",
  },
  "mx@max-rail": {
    auto: "max-rail:mx-auto",
  },
  my: {
    "-12": "-my-12",
    "-8": "-my-8",
  },
  mt: {
    2: "mt-2",
    4: "mt-4",
    8: "mt-8",
    16: "mt-16",
    28: "mt-28",
    40: "mt-40",
  },
  "mt@first-of-type": {
    8: "first-of-type:mt-8",
  },
  "mt@focus": {
    8: "focus:mt-8",
  },
  "mt@max-phone": {
    16: "max-phone:mt-16",
  },
  "mt@max-rail": {
    8: "max-rail:mt-8",
  },
  "mt@rail-479": {
    4: "rail-479:mt-4",
  },
  "mt@rail-collapsed": {
    auto: "rail-collapsed:mt-auto",
  },
  mr: {
    "-12": "-mr-12",
  },
  mb: {
    0: "mb-0",
    2: "mb-2",
    8: "mb-8",
    12: "mb-12",
    16: "mb-16",
    24: "mb-24",
    28: "mb-28",
  },
  "mb@last": {
    0: "last:mb-0",
  },
  "mb@max-phone": {
    4: "max-phone:mb-4",
    16: "max-phone:mb-16",
  },
  "mb@max-phone:heading-inside": {
    0: "max-phone:heading-inside:mb-0",
  },
  "mb@rail-640": {
    0: "rail-640:mb-0",
  },
  "mb@rail-850": {
    4: "rail-850:mb-4",
  },
  "mb@rail-short": {
    2: "rail-short:mb-2",
  },
  "ml@focus": {
    "page-margin": "focus:ml-page-margin",
  },
  "ml@tablet": {
    auto: "tablet:ml-auto",
  },
  position: {
    absolute: "absolute",
    fixed: "fixed",
    relative: "relative",
    sticky: "sticky",
  },
  "position@focus": {
    relative: "focus:relative",
  },
  "position@rail-short": {
    sticky: "rail-short:sticky",
  },
  top: {
    0: "top-0",
    2: "top-2",
  },
  right: {
    0: "right-0",
  },
  bottom: {
    full: "bottom-full",
  },
  "bottom@rail-short": {
    0: "rail-short:bottom-0",
  },
  left: {
    2: "left-2",
    "rail-left": "left-rail-left",
  },
  w: {
    1: "w-size-1",
    14: "w-size-14",
    28: "w-size-28",
    36: "w-size-36",
    "entry-figure-fit": "w-size-entry-figure-fit",
    fit: "w-fit",
    full: "w-full",
    "portrait-fit": "w-size-portrait-fit",
    "rail-width": "w-size-rail-width",
  },
  "w@focus": {
    "content-max": "focus:w-size-content-max",
  },
  "w@focus:max-phone": {
    "content-inset-phone": "focus:max-phone:w-size-content-inset-phone",
  },
  "w@focus:max-rail": {
    "content-inset": "focus:max-rail:w-size-content-inset",
  },
  "w@max-phone": {
    30: "max-phone:w-size-30",
    "entry-figure-fit-phone": "max-phone:w-size-entry-figure-fit-phone",
    "portrait-fit-phone": "max-phone:w-size-portrait-fit-phone",
  },
  "w@rail-640": {
    auto: "rail-640:w-auto",
  },
  h: {
    1: "h-size-1",
    3: "h-size-3",
    12: "h-size-12",
    18: "h-size-18",
    36: "h-size-36",
    44: "h-size-44",
    auto: "h-auto",
    full: "h-full",
    "rail-height": "h-size-rail-height",
  },
  "h@focus": {
    auto: "focus:h-auto",
  },
  "h@max-phone": {
    30: "max-phone:h-size-30",
  },
  minW: {
    0: "min-w-size-0",
    44: "min-w-size-44",
    "toggle-label": "min-w-size-toggle-label",
  },
  "minW@narrow": {
    0: "narrow:min-w-size-0",
  },
  "minW@rail-collapsed": {
    0: "rail-collapsed:min-w-size-0",
    56: "rail-collapsed:min-w-size-56",
  },
  "minW@tiny": {
    0: "tiny:min-w-size-0",
  },
  minH: {
    44: "min-h-size-44",
    48: "min-h-size-48",
  },
  "minH@focus": {
    44: "focus:min-h-size-44",
  },
  "minH@rail-850": {
    44: "rail-850:min-h-size-44",
  },
  "minH@rail-short": {
    44: "rail-short:min-h-size-44",
  },
  maxW: {
    measure: "max-w-measure",
    "measure-narrow": "max-w-measure-narrow",
    "page-max": "max-w-size-page-max",
  },
  "maxW@max-phone": {
    "page-phone-max": "max-phone:max-w-size-page-phone-max",
  },
  "maxW@max-rail": {
    "content-max": "max-rail:max-w-size-content-max",
    "page-bar-max": "max-rail:max-w-size-page-bar-max",
  },
  size: {
    mark: "mark-size",
  },
  scrollMt: {
    8: "scroll-mt-8",
    16: "scroll-mt-16",
    24: "scroll-mt-24",
  },
  "scrollMt@max-phone": {
    40: "max-phone:scroll-mt-40",
  },
  "scrollMt@max-rail": {
    16: "max-rail:scroll-mt-16",
    24: "max-rail:scroll-mt-24",
    32: "max-rail:scroll-mt-32",
  },
  "scrollPb@rail-short": {
    64: "rail-short:scroll-pb-64",
  },
  columns: {
    about: "grid-cols-about",
    "book-row": "grid-cols-book-row",
    "entry-figure": "grid-cols-entry-figure",
    fill: "grid-cols-fill",
    halves: "grid-cols-halves",
    inventory: "grid-cols-inventory",
    page: "grid-cols-page",
    "stack-link": "grid-cols-stack-link",
    thirds: "grid-cols-thirds",
  },
  "columns@max-phone": {
    "entry-figure-phone": "max-phone:grid-cols-entry-figure-phone",
    fill: "max-phone:grid-cols-fill",
    halves: "max-phone:grid-cols-halves",
    "stack-link-phone": "max-phone:grid-cols-stack-link-phone",
  },
  "columns@rail-640": {
    halves: "rail-640:grid-cols-halves",
  },
  "columns@rail-compact": {
    "about-compact": "rail-compact:grid-cols-about-compact",
  },
  areas: {
    about: "areas-about",
  },
  "areas@max-phone": {
    "about-phone": "max-phone:areas-about-phone",
    "stack-phone": "max-phone:areas-stack-phone",
  },
  area: {
    copy: "area-copy",
    portrait: "area-portrait",
  },
  "area@max-phone": {
    copy: "max-phone:area-copy",
    line: "max-phone:area-line",
    mark: "max-phone:area-mark",
    name: "max-phone:area-name",
  },
  "area@max-phone:heading-inside": {
    heading: "max-phone:heading-inside:area-heading",
  },
  col: {
    1: "col-1",
    2: "col-2",
    start: "col-start-1",
  },
  "col@max-phone:last": {
    "span-full": "max-phone:last:col-span-full",
  },
  "col@rail-640": {
    "span-full": "rail-640:col-span-full",
  },
  "col@rail-640:last": {
    "span-full": "rail-640:last:col-span-full",
  },
  row: {
    1: "row-1",
  },
} as const;

export const layout = tv({ variants: LAYOUT_VARIANTS });
