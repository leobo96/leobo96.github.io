---
name: Leonardo Bonaventura — personal site
description: >-
  Light-first identity card as an annotated book (Marginalia, decided
  12 Dec 2026). Carta page, Nero notte text, Blu Mediterraneo accent; dark
  is a full token remap (Carbone page, Sabbia text, Turchese Vivo accent)
  behind a toggle, never the default. Newsreader serif carries the page,
  system mono carries the marginalia and labels. The one vivid is the
  darkened magenta line under the LB mark. One 760px column with the rail
  on its right, in English and Italian (26 Dec 2026).
colors:
  light:
    surface-page: "oklch(0.927 0.018 81.3)"        # Carta #EDE6DA
    surface-card: "oklch(0.854 0.017 79.3)"        # Sabbia pallida #D5CEC3
    surface-dark: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    text-primary: "oklch(0.174 0.013 300.3)"       # Nero notte #110F15
    text-secondary: "oklch(0.404 0.02 52.1)"       # Bruno scuro #52463F
    text-on-dark: "oklch(0.854 0.017 79.3)"        # Sabbia pallida #D5CEC3
    accent-primary: "oklch(0.578 0.125 246.6)"     # Blu Mediterraneo #2F7FBF
    accent-on-dark: "oklch(0.675 0.102 208.5)"     # Turchese Vivo #35A8B8
    vivid-once: "oklch(0.536 0.165 351.7)"         # Magenta scuro #B03A78
    accent-fill: "oklch(0.507 0.106 245.7)"        # Blu scuro #276A9E
    accent-text-small: "oklch(0.507 0.106 245.7)"  # Blu scuro, Carta only
    mark-tile: "oklch(0 0 0 / 0.045)"
    mark-ring: "oklch(0 0 0 / 0.06)"
    border-subtle: "oklch(0.174 0.013 300.3 / 0.16)"   # hairlines read
    border-on-dark: "oklch(0.854 0.017 79.3 / 0.24)"
    toggle-track: "oklch(0.554 0.018 67.4)"        # #7A7168, neutral
    toggle-track-on: "oklch(0.43 0.014 67)"        # neutral warm grey, one step darker
    toggle-knob: "{colors.light.surface-page}"  # hollow paper square in light, ink edge (ink-filled read as dark)
    toggle-knob-on: "oklch(0.675 0.102 208.5)"     # Turchese Vivo #35A8B8
  dark:
    surface-page: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    surface-card: "oklch(0.335 0.012 314.7)"       # #39353B, one step lighter
    surface-dark: "oklch(0.225 0.011 319.5)"   # slab, a clear step below the dark page
    text-primary: "oklch(0.854 0.017 79.3)"        # Sabbia pallida
    text-secondary: "oklch(0.76 0.008 80)"         # #BBB6B1
    text-on-dark: "oklch(0.854 0.017 79.3)"
    accent-primary: "oklch(0.675 0.102 208.5)"     # Turchese Vivo
    accent-text-small: "oklch(0.675 0.102 208.5)"  # blue text remaps to turquoise
    vivid-once: "oklch(0.68 0.131 351)"            # magenta, desaturated ~20%
    accent-fill: "oklch(0.507 0.106 245.7)"        # unchanged from light
    mark-tile: "oklch(1 0 0 / 0.06)"
    mark-ring: "oklch(1 0 0 / 0.1)"
    border-subtle: "oklch(0.854 0.017 79.3 / 0.24)"
    toggle-track: "oklch(0.52 0.012 72)"           # neutral, edge survives on Carbone
    toggle-track-on: "oklch(0.52 0.012 72)"        # track stays neutral when on
    # Inherited unchanged from light (not redeclared in dark CSS):
    # accent-on-dark, border-on-dark,
    # toggle-knob, toggle-knob-on (Turchese Vivo), focus-ring-on-dark.
  # Semantic roles: typography/borders/components reference roles, never
  # a theme variant; each role names its light and dark value.
  roles:
    surface-page: { light: "{colors.light.surface-page}", dark: "{colors.dark.surface-page}" }
    surface-card: { light: "{colors.light.surface-card}", dark: "{colors.dark.surface-card}" }
    surface-dark: { light: "{colors.light.surface-dark}", dark: "{colors.dark.surface-dark}" }
    text-primary: { light: "{colors.light.text-primary}", dark: "{colors.dark.text-primary}" }
    text-secondary: { light: "{colors.light.text-secondary}", dark: "{colors.dark.text-secondary}" }
    text-on-dark: { light: "{colors.light.text-on-dark}", dark: "{colors.dark.text-on-dark}" }
    accent-primary: { light: "{colors.light.accent-primary}", dark: "{colors.dark.accent-primary}" }
    accent-text-small: { light: "{colors.light.accent-text-small}", dark: "{colors.dark.accent-text-small}" }
    accent-on-dark: { light: "{colors.light.accent-on-dark}", dark: "{colors.light.accent-on-dark}" }
    vivid-once: { light: "{colors.light.vivid-once}", dark: "{colors.dark.vivid-once}" }
    border-subtle: { light: "{colors.light.border-subtle}", dark: "{colors.dark.border-subtle}" }
    toggle-track: { light: "{colors.light.toggle-track}", dark: "{colors.dark.toggle-track}" }
    toggle-knob: { light: "{colors.light.toggle-knob}", dark: "{colors.light.toggle-knob}" }
    accent-fill: { light: "{colors.light.accent-fill}", dark: "{colors.dark.accent-fill}" }
    border-on-dark: { light: "{colors.light.border-on-dark}", dark: "{colors.light.border-on-dark}" }
    focus-ring: { light: "{colors.roles.accent-primary}", dark: "{colors.roles.accent-on-dark}" }
    focus-ring-on-dark: { light: "{colors.roles.accent-on-dark}", dark: "{colors.roles.accent-on-dark}" }
    toggle-track-on: { light: "{colors.light.toggle-track-on}", dark: "{colors.dark.toggle-track-on}" }
    toggle-knob-on: { light: "{colors.light.toggle-knob-on}", dark: "{colors.light.toggle-knob-on}" }
typography:
  serif:
    fontFamily: '"Newsreader", Georgia, "Times New Roman", serif'
    fontWeight: "400, 600 + italic 400"   # self-hosted subset woff2, OFL
  mono:
    fontFamily: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'
    fontWeight: 400                       # system stack, marginalia only
  hero:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: "clamp(52px, 16px + 8vw, 96px)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: -0.035em
  title-line:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: "clamp(21px, 2.6vw, 24px)"
    fontWeight: 600
    lineHeight: 1.3
    color: "{colors.roles.text-primary}"
  hero-line:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 20px
    lineHeight: 1.55
  section-heading:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: clamp(28px, 4vw, 36px)
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
    color: "{colors.roles.text-primary}"
  rail-label:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 13px
    letterSpacing: 0.14em
    textTransform: uppercase
    color: "{colors.roles.text-secondary}"
    borderTop: "1px dotted {colors.roles.border-subtle}"
  group-heading:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 13px
    fontWeight: 400
    letterSpacing: 0.12em
    textTransform: uppercase
    color: "{colors.roles.text-secondary}"
  entry-title:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 24px
    fontWeight: 600
    fontWeightUnlinked: 400
    lineHeight: 1.25
  body:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 19px
    fontSizeMobile: 18px
    lineHeight: 1.65
  label:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 13px
    letterSpacing: 0.12em
    textTransform: uppercase
    color: "{colors.roles.text-secondary}"
  rail:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 14px
    lineHeight: 1.5
  stack-name:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 14px
    letterSpacing: 0.04em
  stack-line:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 16px
    lineHeight: 1.4
    color: "{colors.roles.text-secondary}"
  inventory:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 13px
    lineHeight: 1.35
  inventory-summary:
    fontFamily: "{typography.serif.fontFamily}"
    fontStyle: italic
    fontSize: 20px
    color: "{colors.roles.text-secondary}"
  signature-mark:
    fontFamily: "{typography.serif.fontFamily}"
    fontWeight: 600
    fontSize: 28px
    fontSizeHero: 20px
    fontSizeCollapsed: 24px
  signature-note:
    fontFamily: "{typography.serif.fontFamily}"
    fontStyle: italic
    fontSize: 16px
    fontSizeCollapsed: 15px
    color: "{colors.roles.text-secondary}"
  footer:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 14px
    colophonFontSize: 17px
  ext-icon:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 15px
  compact-title:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 20px
    fontWeight: 400
rounded:
  portrait: 8px
  button: 8px
  toggle-plate: 8px
  toggle-knob: 4px
  signature-rule: 2px
  focus-outline: 4px
  proof-figure: 0
spacing:
  section-y: 96px
  section-y-phone: 80px
  page-gap: 64px
  rail-stack: "clamp(32px, 5vh, 56px)"
  container-padding: 28px
  hero-padding: "72px top, 56px bottom"
  about-gap: 44px
  page-margin: "(100vw - rail-width - page-gap - content-max) / 2"
  rail-left: "page-margin + content-max + page-gap"
size:
  size-1: 1px
  size-3: 3px
  size-9: 9px
  size-12: 12px
  size-14: 14px
  size-18: 18px
  size-24: 24px
  size-28: 28px
  size-30: 30px
  size-36: 36px
  size-40: 40px
  size-48: 48px
  size-56: 56px
  content-max: 760px
  rail-width: 180px
  rail-width-collapsed: 64px
  page-max: 1100px
  portrait: 216px
  portrait-compact: 184px
  portrait-phone: 240px
  entry-figure: 104px
  entry-figure-phone: 92px
  inventory-label: 212px
  stack-label: 160px
  toggle-label: 5ch
  cue-plate: 26px
  mark: 26px                            # stack mark default size
  mark-glyph: 29px
  portrait-fit: "min(216px, 100%)"
  portrait-fit-phone: "min(240px, 66vw)"
  entry-figure-fit: "min(104px, 100%)"
  entry-figure-fit-phone: "min(92px, 100%)"
  rail-height: "calc(100dvh - 63px)"
  page-bar-max: "content-max + 56px"
  page-phone-max: "content-max + 40px"
  content-inset: "min(content-max, 100% - 56px)"
  content-inset-phone: "calc(100% - 40px)"
scales:
  text:
  leading:
  tracking:
    neg-5: "-0.005em"
    10: "0.01em"
    neg-50: "-0.05em"
    neg-110: "-0.11em"
  font-weight:
  radius:
    7: "7px"
    9: "9px"
    button: "8px"
    pill: "999px"
  container:
    measure: "36em"
    measure-narrow: "34em"
  aspect:
    portrait: "3 / 4"
    entry-figure: "184 / 276"
  shadow:
  z-index:
    bar: "50"
    footer: "60"
  opacity:
    mark-muted: "0.82"
    mark-rest: "0.85"
    mark-lift: "0.18"
  scale:
    lift: "1.05"
    zoom: "1.04"
    mark: "0.85"
    mark-compact: "0.72"
  outline-offset:
    focus: "2px"
  underline-offset:
    link: "var(--spacing-4)"
    current: "var(--spacing-4)"
  underline-thickness:
    hairline: "1px"
    current: "2px"
  vertical-align:
    icon: "0.12em"
    knob: "-1px"
  duration:
    ledger: "180ms"
  transition-property:
    link: "color, background-color, border-color, text-decoration-color"
    border-color: "border-color"
    border-top-color: "border-top-color"
    text-color: "color"
    fade-move: "opacity, transform"
    move-color: "transform, color"
    knob: "translate, background-color, box-shadow"
    nudge: "transform"
  animation-delay:
    step-1: "40ms"
    step-2: "80ms"
    step-3: "120ms"
    step-4: "160ms"
  grid-columns:
    fill: "minmax(0, 1fr)"
    halves: "1fr 1fr"
    thirds: "repeat(3, minmax(0, 1fr))"
    about: "var(--size-portrait) minmax(0, 1fr)"
    about-compact: "var(--size-portrait-compact) minmax(0, 1fr)"
    entry-figure: "var(--size-entry-figure) minmax(0, 1fr)"
    entry-figure-phone: "var(--size-entry-figure-phone) minmax(0, 1fr)"
    stack-link: "var(--size-36) minmax(0, 1fr)"
    stack-link-phone: "var(--size-30) minmax(0, 1fr)"
    inventory: "var(--size-inventory-label) minmax(0, 1fr)"
    book-row: "auto minmax(var(--size-24), 1fr) auto"
    stack-group: "var(--size-stack-label) minmax(0, 1fr)"
  grid-areas:
    identity: "\"portrait copy\" \"portrait cards\""
    identity-phone: "\"copy\" \"portrait\" \"cards\""
  mixed-colours:
    border-hover: "color-mix(in oklch, var(--color-text-secondary) 42%, transparent)"
    text-on-dark-muted: "color-mix(in oklch, var(--color-text-on-dark) 78%, transparent)"
    text-on-dark-soft: "color-mix(in oklch, var(--color-text-on-dark) 82%, transparent)"
    text-footer-note: "color-mix(in oklch, var(--color-text-primary) 90%, var(--color-text-secondary))"
    border-portrait: "color-mix(in oklch, var(--color-text-secondary) 24%, transparent)"
    border-dots: "color-mix(in oklch, var(--color-text-secondary) 30%, transparent)"
breakpoints:
  width: [1280, 1024, 641, 390, 340]
  height: [850, 760, 640]
motion:
  duration-hover: 150ms
  duration-ledger: 180ms
  duration-rail: 280ms
  duration-reveal: 450ms
  duration-entrance: 500ms
  duration-rule: 500ms
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
borders:
  hairline: "1px solid {colors.roles.border-subtle}"
  ledger: "1px dotted {colors.roles.border-subtle}"
  portrait: "1px solid color-mix(in oklch, text-secondary 24%, transparent)"
  focus: "2px solid focus-ring, 2px offset, 4px radius"
iconography:
  nav: none
  external: "↗"
  external-size: 15px
  stack-mark-size: "22-29px"
components:
  rail:
    width: "{size.rail-width}"
    width-collapsed: "{size.rail-width-collapsed}"
    side: right
    position: fixed
    from: 1024px
    collapsible: true
    nav-items: 6
  phone-header:
    background: "{colors.roles.surface-page}"
    borderBottom: "{borders.hairline}"
    position: sticky
    height: 64px
    max-width: 1023px
  stack:
    card: flat, mark beside the text from 641px and above it on a phone
    columns: 2
    mark-size-solid: 26px
    mark-size-glyph: 27px
    mark-size-wide: 29px
    mark-opacity-solid-light: "0.58-0.62"
    mark-opacity-glyph-light: "0.70-0.78"
    mark-opacity-solid-dark: "0.58-0.64"
    mark-opacity-glyph-dark: "0.70-0.80"
  signature:
    mark: LB
    rule: "{colors.roles.vivid-once}"
    rule-size: 28x3px
    place: under LB in the header and the rail
    note: "notes, late"
  portrait:
    source: src/assets/leonardo.jpg
    width: "{size.portrait}"
    radius: "{rounded.portrait}"
    border: "{borders.portrait}"
  proof-figure:
    source: src/assets/cinema-milano.webp
    width: 104px
    width-mobile: 92px
  footer:
    background: "{colors.roles.surface-page}"
    color: "{colors.roles.text-secondary}"
    height: 63px
  theme-toggle:
    track: "{colors.roles.toggle-track}"
    track-on: "{colors.roles.toggle-track-on}"
    knob: "{colors.roles.toggle-knob}"
    knob-on: "{colors.roles.toggle-knob-on}"
    width: 36px
    height: 18px
    radius: "{rounded.toggle-plate}"
  favicon:
    source: src/assets/favicon.svg
  og-image:
    source: src/assets/og.png
    size: 1200x630
rules:
  - {"id": "R-light-first", "rule": "Light is the base. Dark is a full token remap behind a persisted toggle, never taken from `prefers-color-scheme`, and absent without JS.", "applies": "Theme"}
  - {"id": "R-two-voice", "rule": "Serif is the book (name, titles, prose). Mono is the annotation (nav, labels, captions). No sans, no third family.", "applies": "Type"}
  - {"id": "R-one-signature", "rule": "One magenta signature per page: the line under LB in the header or rail.", "applies": "Signature"}
  - {"id": "R-magenta-once", "rule": "Magenta is the LB line and the 96 Toolkit family asterisk only. Never a background, never body text, never a second vivid colour.", "applies": "Colour"}
  - {"id": "R-no-decoration", "rule": "No nav icons, section or entry numbers, bracket counts or per-entry labels. Card and profile-link icons are the named exception.", "applies": "Nav, entries"}
  - {"id": "R-flat", "rule": "No shadows or gradients. Cards follow Cards and phone navigation. To stand out, change surface or type. Two named exceptions: the drafting grid behind the masthead and the one framed session panel.", "applies": "All surfaces"}
  - {"id": "R-breathe", "rule": "Sections must breathe: 96px between them (80px on a phone) and 32px between a heading and its content; no rule between sections except under the masthead.", "applies": "Layout"}
  - {"id": "R-soft-corners", "rule": "Soft corners: every box, control and framed item has an 8px radius; no sharp corners. Hairline dividers stay straight.", "applies": "Shape"}
  - {"id": "R-ledger", "rule": "Long lists are card grids; projects are outlined cards, the rest flat cards, and the inventory stays text rows.", "applies": "Projects, Notes, Stack, Letture"}
  - {"id": "R-real-material", "rule": "Real images only: the portrait, official logos (grayscale; the 96* mark keeps its palette colours) and the card icons. Anything else needs a fact behind it.", "applies": "Imagery"}
  - {"id": "R-mono-marks", "rule": "Tool and product logos are official, grayscale and in optical size classes. Brand colours never enter the palette.", "applies": "Stack, Projects"}
  - {"id": "R-one-link-dialect", "rule": "All content and external links share one underline (1px, 3px offset, accent). External links carry ↗ and open in a new tab. Internal nav is the only exception.", "applies": "Links"}
  - {"id": "R-touch-targets", "rule": "Touch targets are at least 44px in both dimensions.", "applies": "All controls"}
  - {"id": "R-mono-floor", "rule": "No mono text below 13px on desktop.", "applies": "Labels, rail"}
  - {"id": "R-no-buttons", "rule": "No buttons or calls to action without a `PRODUCT.md` decision. The only call to action is Accept on the analytics notice; theme, language, menu and rail controls are controls, not calls to action.", "applies": "Page"}
  - {"id": "R-no-tailwind", "rule": "Tailwind v4 reads its theme from `@leobo96/design-system` and `src/app/styles/site.css` only: no default palette, spacing or radii, no `tailwind.config`. No webfont CDNs, sans or third type family.", "applies": "Build, type"}
  - {"id": "R-spacing-scale", "rule": "Spacing tokens (`--spacing-*`) are for padding, margin, gap and offsets only: `p-8`, `gap-12`, `scroll-mt-40`, or `var(--spacing-N)` in CSS. No other px values. A new step is added to the scale first.", "applies": "All markup and CSS"}
  - {"id": "R-size-tokens", "rule": "Width, height, min, max and track sizes use the `--size-*` group (`w-size-portrait-fit`, `min-h-size-44`, `var(--size-N)` in CSS). A spacing class never reads a size token and a size class never reads a spacing token; `npm run design:check` fails on either.", "applies": "All markup and CSS"}
  - {"id": "R-no-arbitrary-values", "rule": "Markup uses theme tokens or named utilities. No `[..]` arbitrary values or variants and no Tailwind default tokens (`--*: initial` in the theme). A new value is a token in `src/app/styles/site.css` (or the shared package) or an `@utility` there first. `scripts/check-no-arbitrary-values.py` enforces it.", "applies": "All TSX"}
  - {"id": "R-layout-look-split", "rule": "`className` lives only on native HTML elements, and layout and look sit on different elements. Layout is display, flex, grid, gap, padding, margin, width and height, min and max sizes, aspect ratio, object fit, position and inset with its z-index, scroll-margin, columns, areas, placement and alignment, with their responsive variants: it goes on the wrapper or structural element, written as token classes in `className` (`<ul className=\"flex flex-col gap-12\">`). Look is colour, border, background, shadow, radius, opacity, transition, filter, hover, focus and dark states, animation, `before:` styling, and the scroll container's own overflow, overscroll, scroll-padding and scrollbar: it goes on the element inside. No `className` string, constant or `tv()` slot holds both; markers (`group`, hook classes) and `duration-*`/`ease-*` declare nothing. Text is the Typography role: an element that needs a box of its own and a role (a link's 44px hit area, a flex row of text) takes `className={cx(layout, typeRole(\"role\"))}`, so the role's classes join the layout and never the look. There are no layout components: layout is the HTML element and its token classes. Documented exceptions, each named in a `layout-look-exception: <name>` comment at the element: `skip-link`: the skip link is hidden by layout and clip until `:focus` gives it a size, border and plate in one state, so one element carries both; `rail-box-transition`: the fixed rail box transitions its own width and left, so the transition sits with them; `page-grid-transition`: the page grid transitions its own column template, so the transition sits with the columns. `scripts/check-layout-look-split.py` enforces it.", "applies": "All TSX"}
  - {"id": "R-no-component-classname", "rule": "Components take no `className`, no `look` or `layout` prop carrying class strings and no prop that masks one utility (`mb`, `gap`, `w`, `display`). To space, align or restyle a component, wrap it in an HTML element that carries the classes; a component exposes only real variants (`role`, `linked`, `compact`, `glyph`, `rhythm`, `place`). `scripts/check-no-component-classname.py` enforces it.", "applies": "All TSX"}
  - {"id": "R-variants-tailwind-variants", "rule": "Component variants are defined with the `tailwind-variants` library (`tv()` from `tailwind-variants/lite`: no conflict merging, the theme resets Tailwind's defaults and components take no `className`), never hand-written lookup tables or string joins. A recipe lives in the file that owns the HTML it styles (the Typography `role` recipe in `Typography.tsx`, a section's slots in its own file), keyed by meaning with `variants`, boolean variants and `slots`; prop types come from `VariantProps`. A variant key names a state or style, never a utility (`mb`, `gap`, `w`, `p`, `className`). Class strings stay literal inside the `tv({...})` object so Tailwind sees them; `check:layout` scans them and `check:variants` checks the keys.", "applies": "All component variants"}
  - {"id": "R-text-via-typography", "rule": "Every textual element (p, h1-h6, span with text, li, a, button label, summary, figcaption) renders through `Typography` with a role (an element that also needs its own box, such as a link's hit area, takes the role's classes with `typeRole` next to its layout) and carries no `text-*`, `font-*`, `leading-*`, `tracking-*`, `uppercase`, `italic`, decoration or text-colour class. A new look is a new role in `Typography.tsx` (or a named `type-*` utility in `site.css`), never an override. `scripts/check-layout-look-split.py` enforces it.", "applies": "All TSX"}
  - {"id": "R-type-roles", "rule": "Text takes a Typography role (`preset`) and a tag. No size, weight or colour props at call sites; a new look is a new `--text-<role>` token in `site.css` and a line in `Typography.tsx`.", "applies": "All TSX"}
  - {"id": "R-reduced-motion", "rule": "All motion stops under `prefers-reduced-motion` and in print.", "applies": "Motion"}
  - {"id": "R-declared-voids", "rule": "Empty space is allowed only where it is named: around the masthead.", "applies": "Layout"}
  - {"id": "R-source-of-truth", "rule": "`src/app/styles/site.css` wins over this file for the site's own tokens; the shared package wins for core tokens. Run `npm run design:sync` after changing a site token.", "applies": "Tokens"}
responsive:
  - {"at": "≥1280px", "change": "Docs right column (wiki only); the site's column and rail stay as at 1024px."}
  - {"at": "≥1024px", "change": "760px column with the 180px rail on its right."}
  - {"at": "<1024px", "change": "Phone header replaces the rail; the column keeps a 760px maximum."}
  - {"at": "≤640px", "change": "Section spacing 80px, edges 20px, portrait under the About line, Projects in one column, other grids in two, the toolkit block and drafting field run to both edges."}
  - {"at": "<390px", "change": "Theme and language move from the header into the menu."}
---

# DESIGN.md — Leonardo Bonaventura, personal site

An identity card as an annotated book ("Marginalia"): one 760px column with a
rail on its right, a masthead on a drafting field, an inverse block for 96
Toolkit, then card grids (26 Dec 2026). Warm paper, near-black text, one blue
accent. Light is the base; dark is an optional remap.

**The common design lives in `@leobo96/design-system/DESIGN.md`**, shared
with the toolkit wiki. This file only adds what is this site's own.

This site extends the shared Marginalia theme, `@leobo96/design-system`
(its `DESIGN.md` documents the core palette, type, spacing and size
scales, motion and base rules). The core tokens are not repeated here:
`src/app/styles/site.css` holds this site's own tokens and is the source of
truth for them. This file records those extensions, the colour roles and
the rules around them. Audience and anti-goals are in
`PRODUCT.md`. History is in `DESIGN-CHANGELOG.md`; the earlier full prose
is in `DESIGN-ARCHIVE.md`.

| To find | Look in |
|---|---|
| Any token value (colour, type, spacing, motion) | Frontmatter above, or the tables below |
| What must always or never be true | [Rules](#rules-dos-and-donts) |
| How a component behaves | [Components](#components) |
| Why something is the way it is | `DESIGN-CHANGELOG.md`, then `DESIGN-ARCHIVE.md` |

Tables marked *generated* are rebuilt from the frontmatter by
`npm run design:sync`. `npm run design:check` fails if they are stale.

## Rules (Do's and Don'ts)

<!-- design:rules -->
| ID | Rule | Applies to |
|---|---|---|
| `R-light-first` | Light is the base. Dark is a full token remap behind a persisted toggle, never taken from `prefers-color-scheme`, and absent without JS. | Theme |
| `R-two-voice` | Serif is the book (name, titles, prose). Mono is the annotation (nav, labels, captions). No sans, no third family. | Type |
| `R-one-signature` | One magenta signature per page: the line under LB in the header or rail. | Signature |
| `R-magenta-once` | Magenta is the LB line and the 96 Toolkit family asterisk only. Never a background, never body text, never a second vivid colour. | Colour |
| `R-no-decoration` | No nav icons, section or entry numbers, bracket counts or per-entry labels. Card and profile-link icons are the named exception. | Nav, entries |
| `R-flat` | No shadows or gradients. Cards follow Cards and phone navigation. To stand out, change surface or type. Two named exceptions: the drafting grid behind the masthead and the one framed session panel. | All surfaces |
| `R-breathe` | Sections must breathe: 96px between them (80px on a phone) and 32px between a heading and its content; no rule between sections except under the masthead. | Layout |
| `R-soft-corners` | Soft corners: every box, control and framed item has an 8px radius; no sharp corners. Hairline dividers stay straight. | Shape |
| `R-ledger` | Long lists are card grids; projects are outlined cards, the rest flat cards, and the inventory stays text rows. | Projects, Notes, Stack, Letture |
| `R-real-material` | Real images only: the portrait, official logos (grayscale; the 96* mark keeps its palette colours) and the card icons. Anything else needs a fact behind it. | Imagery |
| `R-mono-marks` | Tool and product logos are official, grayscale and in optical size classes. Brand colours never enter the palette. | Stack, Projects |
| `R-one-link-dialect` | All content and external links share one underline (1px, 3px offset, accent). External links carry ↗ and open in a new tab. Internal nav is the only exception. | Links |
| `R-touch-targets` | Touch targets are at least 44px in both dimensions. | All controls |
| `R-mono-floor` | No mono text below 13px on desktop. | Labels, rail |
| `R-no-buttons` | No buttons or calls to action without a `PRODUCT.md` decision. The only call to action is Accept on the analytics notice; theme, language, menu and rail controls are controls, not calls to action. | Page |
| `R-no-tailwind` | Tailwind v4 reads its theme from `@leobo96/design-system` and `src/app/styles/site.css` only: no default palette, spacing or radii, no `tailwind.config`. No webfont CDNs, sans or third type family. | Build, type |
| `R-spacing-scale` | Spacing tokens (`--spacing-*`) are for padding, margin, gap and offsets only: `p-8`, `gap-12`, `scroll-mt-40`, or `var(--spacing-N)` in CSS. No other px values. A new step is added to the scale first. | All markup and CSS |
| `R-size-tokens` | Width, height, min, max and track sizes use the `--size-*` group (`w-size-portrait-fit`, `min-h-size-44`, `var(--size-N)` in CSS). A spacing class never reads a size token and a size class never reads a spacing token; `npm run design:check` fails on either. | All markup and CSS |
| `R-no-arbitrary-values` | Markup uses theme tokens or named utilities. No `[..]` arbitrary values or variants and no Tailwind default tokens (`--*: initial` in the theme). A new value is a token in `src/app/styles/site.css` (or the shared package) or an `@utility` there first. `scripts/check-no-arbitrary-values.py` enforces it. | All TSX |
| `R-layout-look-split` | `className` lives only on native HTML elements, and layout and look sit on different elements. Layout is display, flex, grid, gap, padding, margin, width and height, min and max sizes, aspect ratio, object fit, position and inset with its z-index, scroll-margin, columns, areas, placement and alignment, with their responsive variants: it goes on the wrapper or structural element, written as token classes in `className` (`<ul className="flex flex-col gap-12">`). Look is colour, border, background, shadow, radius, opacity, transition, filter, hover, focus and dark states, animation, `before:` styling, and the scroll container's own overflow, overscroll, scroll-padding and scrollbar: it goes on the element inside. No `className` string, constant or `tv()` slot holds both; markers (`group`, hook classes) and `duration-*`/`ease-*` declare nothing. Text is the Typography role: an element that needs a box of its own and a role (a link's 44px hit area, a flex row of text) takes `className={cx(layout, typeRole("role"))}`, so the role's classes join the layout and never the look. There are no layout components: layout is the HTML element and its token classes. Documented exceptions, each named in a `layout-look-exception: <name>` comment at the element: `skip-link`: the skip link is hidden by layout and clip until `:focus` gives it a size, border and plate in one state, so one element carries both; `rail-box-transition`: the fixed rail box transitions its own width and left, so the transition sits with them; `page-grid-transition`: the page grid transitions its own column template, so the transition sits with the columns. `scripts/check-layout-look-split.py` enforces it. | All TSX |
| `R-no-component-classname` | Components take no `className`, no `look` or `layout` prop carrying class strings and no prop that masks one utility (`mb`, `gap`, `w`, `display`). To space, align or restyle a component, wrap it in an HTML element that carries the classes; a component exposes only real variants (`role`, `linked`, `compact`, `glyph`, `rhythm`, `place`). `scripts/check-no-component-classname.py` enforces it. | All TSX |
| `R-variants-tailwind-variants` | Component variants are defined with the `tailwind-variants` library (`tv()` from `tailwind-variants/lite`: no conflict merging, the theme resets Tailwind's defaults and components take no `className`), never hand-written lookup tables or string joins. A recipe lives in the file that owns the HTML it styles (the Typography `role` recipe in `Typography.tsx`, a section's slots in its own file), keyed by meaning with `variants`, boolean variants and `slots`; prop types come from `VariantProps`. A variant key names a state or style, never a utility (`mb`, `gap`, `w`, `p`, `className`). Class strings stay literal inside the `tv({...})` object so Tailwind sees them; `check:layout` scans them and `check:variants` checks the keys. | All component variants |
| `R-text-via-typography` | Every textual element (p, h1-h6, span with text, li, a, button label, summary, figcaption) renders through `Typography` with a role (an element that also needs its own box, such as a link's hit area, takes the role's classes with `typeRole` next to its layout) and carries no `text-*`, `font-*`, `leading-*`, `tracking-*`, `uppercase`, `italic`, decoration or text-colour class. A new look is a new role in `Typography.tsx` (or a named `type-*` utility in `site.css`), never an override. `scripts/check-layout-look-split.py` enforces it. | All TSX |
| `R-type-roles` | Text takes a Typography role (`preset`) and a tag. No size, weight or colour props at call sites; a new look is a new `--text-<role>` token in `site.css` and a line in `Typography.tsx`. | All TSX |
| `R-reduced-motion` | All motion stops under `prefers-reduced-motion` and in print. | Motion |
| `R-declared-voids` | Empty space is allowed only where it is named: around the masthead. | Layout |
| `R-source-of-truth` | `src/app/styles/site.css` wins over this file for the site's own tokens; the shared package wins for core tokens. Run `npm run design:sync` after changing a site token. | Tokens |
<!-- /design:rules -->

*Generated.*

## Colors

### Palette

<!-- design:palette -->
| Token | Light | Dark |
|---|---|---|
| `surface-page` | `oklch(0.927 0.018 81.3)`<br>Carta #EDE6DA | `oklch(0.287 0.011 319.5)`<br>Carbone #2D292E |
| `surface-card` | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida #D5CEC3 | `oklch(0.335 0.012 314.7)`<br>#39353B, one step lighter |
| `surface-dark` | `oklch(0.287 0.011 319.5)`<br>Carbone #2D292E | `oklch(0.225 0.011 319.5)`<br>slab, a clear step below the dark page |
| `text-primary` | `oklch(0.174 0.013 300.3)`<br>Nero notte #110F15 | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida |
| `text-secondary` | `oklch(0.404 0.02 52.1)`<br>Bruno scuro #52463F | `oklch(0.76 0.008 80)`<br>#BBB6B1 |
| `text-on-dark` | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida #D5CEC3 | `oklch(0.854 0.017 79.3)` |
| `accent-primary` | `oklch(0.578 0.125 246.6)`<br>Blu Mediterraneo #2F7FBF | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo |
| `accent-on-dark` | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo #35A8B8 | same as light |
| `vivid-once` | `oklch(0.536 0.165 351.7)`<br>Magenta scuro #B03A78 | `oklch(0.68 0.131 351)`<br>magenta, desaturated ~20% |
| `accent-fill` | `oklch(0.507 0.106 245.7)`<br>Blu scuro #276A9E | `oklch(0.507 0.106 245.7)`<br>unchanged from light |
| `accent-text-small` | `oklch(0.507 0.106 245.7)`<br>Blu scuro, Carta only | `oklch(0.675 0.102 208.5)`<br>blue text remaps to turquoise |
| `mark-tile` | `oklch(0 0 0 / 0.045)` | `oklch(1 0 0 / 0.06)` |
| `mark-ring` | `oklch(0 0 0 / 0.06)` | `oklch(1 0 0 / 0.1)` |
| `border-subtle` | `oklch(0.174 0.013 300.3 / 0.16)`<br>hairlines read | `oklch(0.854 0.017 79.3 / 0.24)` |
| `border-on-dark` | `oklch(0.854 0.017 79.3 / 0.24)` | same as light |
| `toggle-track` | `oklch(0.554 0.018 67.4)`<br>#7A7168, neutral | `oklch(0.52 0.012 72)`<br>neutral, edge survives on Carbone |
| `toggle-track-on` | `oklch(0.43 0.014 67)`<br>neutral warm grey, one step darker | `oklch(0.52 0.012 72)`<br>track stays neutral when on |
| `toggle-knob-on` | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo #35A8B8 | same as light |
<!-- /design:palette -->

*Generated.*

### Roles, light and dark

| Role | Light | Dark |
|---|---|---|
| Page | Carta | Carbone |
| Card | Sabbia | One step lighter than Carbone |
| Text | Nero notte | Sabbia |
| Secondary text | Bruno scuro | 6.66:1 on Carbone |
| Accent | Blu Mediterraneo, large or bold only | Turchese Vivo, 5.07:1 on Carbone |
| Small accent text | Blu scuro, on Carta only | Turquoise |
| `accent-fill` | Blu scuro; white on it is 5.78:1 | Unchanged |
| Focus ring | `accent-primary`, 2px, 2px offset | `accent-on-dark` |

Every blue-text role becomes turquoise in dark, because Blu scuro fails as
small text there. `accent-fill` appears only in text selection.

### Contrast

Bars are scaled to 16:1. Small text needs 4.5:1 (about 6 blocks).

| Role | On Carta | On Sabbia | On Carbone | On footer |
|---|---|---|---|---|
| text-primary (light) | ████████████████████ 15.34 | ███████████████ 12.19 | — | — |
| text-secondary (light) | █████████ 7.34 | ███████ 5.83 | — | — |
| accent-primary (light, large/bold only) | ████ 3.45 | ███ 2.74 | — | — |
| accent-text-small (light) | ██████ 4.65 | █████ 3.70 | — | — |
| vivid-once (light, rule only) | ██████ 4.55 | █████ 3.61 | — | — |
| text-primary (dark) | — | — | ███████████ 9.17 | ██████████████ 11.12 |
| text-secondary (dark) | — | — | ████████ 6.66 | ██████████ 8.08 |
| accent-primary (dark) | — | — | ██████ 5.07 | ████████ 6.15 |
| vivid-once (dark, rule only) | — | — | ██████ 4.65 | ███████ 5.64 |

`accent-primary` (light) and the magenta rule are large or graphic only.
Small text roles meet AA on their declared grounds.

## Typography

Newsreader (OFL, self-hosted woff2: 400, 600, 400 italic) carries the page.
The system mono stack carries the marginalia.

| Role | Font | Size | Weight | Note |
|---|---|---|---|---|
| Name (h1) | Serif | clamp 52-96px (`type-masthead`) | 600 | The protagonist |
| Job title | Serif, ink | clamp 21-24px | 600 | Ink, not link blue |
| Section heading | Serif | clamp(28px, 4vw, 36px) | 600 | Protagonist of its section |
| Entry title | Serif | 24px | 600 linked, 400 unlinked | |
| Notes and book titles | Serif | 20px | 400 | Notes in true italic |
| Body | Serif | 19px (18px ≤640px) | 400 | Line height 1.65 |
| Group labels | Mono | 13px | 400 | Secondary ink, uppercase, 0.12em |

- Job title is two nowrap segments with a middot; they stack at ≤640px and the middot goes.
- Notes use `font-synthesis: none`, so there is no faux bold italic.
- Headings use `text-wrap: balance`, prose `text-wrap: pretty`.
- Index teasers stay under about 140 characters, two lines.

### Typography roles

Every piece of text takes one role: `<Typography preset="entryTitle" as="h3">`.
A role is a set of utilities over a `--text-<role>` token in `site.css`, and it
owns family, size, weight, style, line height, tracking, case and colour. Call sites pass
`preset` and the tag, never size, weight or colour. A new look is a new role.

| Group | Roles |
|---|---|
| Hero | `name`, `jobTitle` |
| Headings | `sectionHeading`, `entryTitle`, `entryTitleCompact`, `noteTitle`, `inventoryTitle`, `bookTitle` |
| Display | `type-display`, `type-statement`, `type-aside` (utilities); `lead`, `label`, `quiet` (roles) |
| Prose | `body`, `intro`, `teaser`, `caption`, `colophon` |
| Labels | `groupLabel`, `metaLabel`, `controlLabel`, `bookMeta`, `inventoryTool`, `stackName` |
| Links | `navItem`, `elsewhereLink`, `inlineLink` |
| Signature note | `type-signature-note`, italic "notes, late" | In the masthead only |
| Clock | `clockLabel`, `clockTime` |

- Link roles (`navItem`, `elsewhereLink`, `inlineLink`, `entryTitle*`, `bookTitle`, `stackName`) set no colour, so hover and current states come from the link.
- `navItem`, `elsewhereLink` and `inlineLink` take their size from the container (rail, footer, top bar, prose).
- `Typography` takes no `className`. Layout classes (margin, max-width) go on a wrapper element around it.

## Layout

### Spacing and size

<!-- design:spacing -->
| Token | Value |
|---|---|
| `section-y` | 96px |
| `section-y-phone` | 80px |
| `page-gap` | 64px |
| `rail-stack` | clamp(32px, 5vh, 56px) |
| `container-padding` | 28px |
| `hero-padding` | 72px top, 56px bottom |
| `about-gap` | 44px |
| `page-margin` | (100vw - rail-width - page-gap - content-max) / 2 |
| `rail-left` | page-margin + content-max + page-gap |
<!-- /design:spacing -->

Size (width, height, min, max, tracks), generated:

<!-- design:size -->
| Token | Value |
|---|---|
| `size-1` | 1px |
| `size-3` | 3px |
| `size-9` | 9px |
| `size-12` | 12px |
| `size-14` | 14px |
| `size-18` | 18px |
| `size-24` | 24px |
| `size-28` | 28px |
| `size-30` | 30px |
| `size-36` | 36px |
| `size-40` | 40px |
| `size-48` | 48px |
| `size-56` | 56px |
| `content-max` | 760px |
| `rail-width` | 180px |
| `rail-width-collapsed` | 64px |
| `page-max` | 1100px |
| `portrait` | 216px |
| `portrait-compact` | 184px |
| `portrait-phone` | 240px |
| `entry-figure` | 104px |
| `entry-figure-phone` | 92px |
| `inventory-label` | 212px |
| `stack-label` | 160px |
| `toggle-label` | 5ch |
| `cue-plate` | 26px |
| `mark` | 26px |
| `mark-glyph` | 29px |
| `portrait-fit` | min(216px, 100%) |
| `portrait-fit-phone` | min(240px, 66vw) |
| `entry-figure-fit` | min(104px, 100%) |
| `entry-figure-fit-phone` | min(92px, 100%) |
| `rail-height` | calc(100dvh - 63px) |
| `page-bar-max` | content-max + 56px |
| `page-phone-max` | content-max + 40px |
| `content-inset` | min(content-max, 100% - 56px) |
| `content-inset-phone` | calc(100% - 40px) |
<!-- /design:size -->

*Generated.* Breakpoint lists are in the frontmatter.

The `space-N` steps are the scale (0-72px, 16 steps) and the only thing `p-`, `m-`, `gap-`, `inset-`, `scroll-m-` and the offsets read. Offsets snap to the scale too (underline offsets 4px, phone scroll margin 40px, chevron lift 2px); the em-relative gap before the external-link arrow is a type token (`--text-gap-icon`). Sizes live in `size-*`: classes are `w-size-<name>`, `h-size-<name>`, `min-w-size-`, `min-h-size-` and `max-w-size-`, so a spacing class cannot resolve a size token. The numeric `size-N` steps are fixed geometry (hairlines, the toggle plate, the stack mark tile, touch targets). Off-scale layout values snap to the nearest step; the ties 6, 10, 14 and 18px go to 8, 8, 16 and 16px so total page height stays level. The named sizes (`portrait`, `rail-left`, `content-inset` ...) are the one place a `calc()` or `min()` lives, so markup never writes one.

### Token scales and named utilities

Every other class resolves to a theme token below or to a named `@utility` in `src/app/styles/site.css` or the shared package (grid areas, filters, transforms, clip-path, scrollbar, stack-mark custom properties). Tailwind's default theme is reset (`--*: initial`), so a class with no token produces nothing. Type sizes are `text-<px>`, line height `leading-<hundredths>`, tracking `tracking-<thousandths of an em>` (`neg-` for negative).

<!-- design:scales -->
| Group | Token | Value |
|---|---|---|
| tracking | `neg-5` | `-0.005em` |
| tracking | `10` | `0.01em` |
| tracking | `neg-50` | `-0.05em` |
| tracking | `neg-110` | `-0.11em` |
| radius | `7` | `7px` |
| radius | `9` | `9px` |
| radius | `button` | `8px` |
| radius | `pill` | `999px` |
| container | `measure` | `36em` |
| container | `measure-narrow` | `34em` |
| aspect | `portrait` | `3 / 4` |
| aspect | `entry-figure` | `184 / 276` |
| z-index | `bar` | `50` |
| z-index | `footer` | `60` |
| opacity | `mark-muted` | `0.82` |
| opacity | `mark-rest` | `0.85` |
| opacity | `mark-lift` | `0.18` |
| scale | `lift` | `1.05` |
| scale | `zoom` | `1.04` |
| scale | `mark` | `0.85` |
| scale | `mark-compact` | `0.72` |
| outline-offset | `focus` | `2px` |
| underline-offset | `link` | `var(--spacing-4)` |
| underline-offset | `current` | `var(--spacing-4)` |
| underline-thickness | `hairline` | `1px` |
| underline-thickness | `current` | `2px` |
| vertical-align | `icon` | `0.12em` |
| vertical-align | `knob` | `-1px` |
| duration | `ledger` | `180ms` |
| transition-property | `link` | `color, background-color, border-color, text-decoration-color` |
| transition-property | `border-color` | `border-color` |
| transition-property | `border-top-color` | `border-top-color` |
| transition-property | `text-color` | `color` |
| transition-property | `fade-move` | `opacity, transform` |
| transition-property | `move-color` | `transform, color` |
| transition-property | `knob` | `translate, background-color, box-shadow` |
| transition-property | `nudge` | `transform` |
| animation-delay | `step-1` | `40ms` |
| animation-delay | `step-2` | `80ms` |
| animation-delay | `step-3` | `120ms` |
| animation-delay | `step-4` | `160ms` |
| grid-columns | `fill` | `minmax(0, 1fr)` |
| grid-columns | `halves` | `1fr 1fr` |
| grid-columns | `thirds` | `repeat(3, minmax(0, 1fr))` |
| grid-columns | `about` | `var(--size-portrait) minmax(0, 1fr)` |
| grid-columns | `about-compact` | `var(--size-portrait-compact) minmax(0, 1fr)` |
| grid-columns | `entry-figure` | `var(--size-entry-figure) minmax(0, 1fr)` |
| grid-columns | `entry-figure-phone` | `var(--size-entry-figure-phone) minmax(0, 1fr)` |
| grid-columns | `stack-link` | `var(--size-36) minmax(0, 1fr)` |
| grid-columns | `stack-link-phone` | `var(--size-30) minmax(0, 1fr)` |
| grid-columns | `inventory` | `var(--size-inventory-label) minmax(0, 1fr)` |
| grid-columns | `book-row` | `auto minmax(var(--size-24), 1fr) auto` |
| grid-columns | `stack-group` | `var(--size-stack-label) minmax(0, 1fr)` |
| grid-areas | `identity` | `"portrait copy" "portrait cards"` |
| grid-areas | `identity-phone` | `"copy" "portrait" "cards"` |
| mixed-colours | `border-hover` | `color-mix(in oklch, var(--color-text-secondary) 42%, transparent)` |
| mixed-colours | `text-on-dark-muted` | `color-mix(in oklch, var(--color-text-on-dark) 78%, transparent)` |
| mixed-colours | `text-on-dark-soft` | `color-mix(in oklch, var(--color-text-on-dark) 82%, transparent)` |
| mixed-colours | `text-footer-note` | `color-mix(in oklch, var(--color-text-primary) 90%, var(--color-text-secondary))` |
| mixed-colours | `border-portrait` | `color-mix(in oklch, var(--color-text-secondary) 24%, transparent)` |
| mixed-colours | `border-dots` | `color-mix(in oklch, var(--color-text-secondary) 30%, transparent)` |
<!-- /design:scales -->

### Responsive behaviour

<!-- design:responsive -->
| Viewport | What changes |
|---|---|
| ≥1280px | Docs right column (wiki only); the site's column and rail stay as at 1024px. |
| ≥1024px | 760px column with the 180px rail on its right. |
| <1024px | Phone header replaces the rail; the column keeps a 760px maximum. |
| ≤640px | Section spacing 80px, edges 20px, portrait under the About line, Projects in one column, other grids in two, the toolkit block and drafting field run to both edges. |
| <390px | Theme and language move from the header into the menu. |
<!-- /design:responsive -->

*Generated.*

```mermaid
flowchart LR
    A["≥1024px<br/>full-width bands"] -->|"<1024px"| B["Stacked"]
    B -->|"≤640px"| C["Phone<br/>one column"]
```

### Frame

| Part | Spec |
|---|---|
| Column | 760px at most (`max-w-column` through `LandingFrame`), 20px edges on a phone, 32px from 641px |
| Rail | Right of the column from 1024px, 180px, fixed; collapsed it keeps theme, language and profile icons and the column stays 760px. While the analytics notice shows it ends above it |
| Phone header | Up to 1023px: LB, theme switch (square knob in a bordered button), language button with its flag, menu (hamburger, then X). Below 390px theme and language move into the menu, which keeps every section and link |
| Language | EN at `/`, IT at `/it`, both prerendered, so there is nothing to swap on load. The button opens a list with flag, name and a tick on the current one; Escape closes the list alone |
| Theme | Light by default; the stored theme and rail state are applied by the boot script before first paint |

### Sections

| Section | Form |
|---|---|
| Masthead | Signature note, name, job title, one line, profile links with icons, on the drafting field; a hairline below |
| About | One line beside the portrait, then four flat cards, two by two |
| 96 Toolkit | Inverse block inside the column: title, one line and one framed session |
| Projects | Three outlined cards, one column on a phone |
| Notes | Flat cards with italic titles, three columns, two on a phone |
| Stack | Category label beside its tools (above them on a phone), two columns of flat cards, then the text inventory |
| Reading | Flat cards: icon, title, author; three columns, two on a phone |

## Components

Layout and controls come from `@leobo96/design-system`: `SiteLayout` (rail,
phone header and menu, footer), `Card`, `CardGrid`, `ProfileLinks`, `Slab`.
Only the content icons and the stack marks are this site's own.

| Component | Spec | Key behaviour |
|---|---|---|
| Masthead | Name, job title in ink, one line, the three profile links | On the drafting field |
| Theme switch | Design-system `ThemeToggle` | No state word, except on the menu row |
| Signature | 28×3px magenta line under LB; "notes, late" over the name | One magenta mark per screen |
| Projects | Outlined `Card`, large title, official logo (grey, the 96* mark in its colours) | The whole card opens the product; wiki and source links sit above it |
| Stack | Flat `Card`, mark beside, mono name | A tool with a site is a link across its card |
| Inventory | Native `<details>`, open by default, text only | Summary says Hide or Show all |
| Toolkit block | `Slab`: the inverse of the page, 8px radius, edge to edge on a phone | The framed session: speaker in accent mono, the request in italic, the report in bold |
| Portrait | `portrait.*`; full 3:4 frame | Never cropped. No caption. 8px radius, no shadow. Dark stays saturated |
| Footer | Profile links, colophon, Milan time | Hairline on paper, every width |
| Analytics notice | Fixed bottom bar, this site's own; Accept is its only button | Gone once accepted, before first paint |
| Favicon, share image | `favicon.*`, `og-image.*` | LB mark with magenta rule. Share image generated by `scripts/generate-share-assets.py` |
| Skip link | First in tab order | Moves focus to main |

### Stack marks

| Class | Size | Opacity, light | Opacity, dark |
|---|---|---|---|
| Solid box | 26px | 0.58-0.62 | 0.58-0.64 |
| Glyph | 27-28px | 0.70-0.78 | 0.70-0.80 |
| Wide mark | 29px | 0.70-0.78 | 0.70-0.80 |

Tone is normalised per brand with `data-mark`.

### Motion

Cards change border and fill on hover, controls change colour (150ms), the
rail collapses over 280ms. Nothing fades or reveals on scroll: every section
is there on load.

## Depth and shape

Depth comes from surface steps and 1px hairlines at 16% (light) and 24%
(dark) alpha. Radii are in `rounded:`; cards take the same 8px
radius.

## References

Checked in Mobbin and Refero before design (23 Dec 2026).

| Decision | Reference | Taken | Left |
|---|---|---|---|
| Drafting field, corner loops, serif statement with italic aside, dark chapter | [Hex](https://refero.design/styles/52c362f0-33ce-4035-9d2d-202c7fab95ae) (Refero) | Composition and marks | Its palette and fonts: Marginalia colours and Newsreader stay |
| Numbered columns over one real session | [Firecrawl](https://mobbin.com/sites/sections/53e926f9-d160-43c8-8641-9b7de2c73581) (Mobbin) | Structure | Brand, commands |
| Docs sidebar fill and coloured page label | [Dub docs](https://refero.design/pages/00923352-7622-485d-a688-85c1c9a12513) (Refero) | Hierarchy | Gradient, hero image |
| Search results with location and excerpt | [Appwrite search](https://refero.design/pages/86bdb9ce-2763-4219-ad9f-1e82aa925ee9) (Refero) | Row anatomy | Header |
| Stack and plugin list: label beside a multi-column list | [Webflow](https://mobbin.com/sites/sections/6dd0bd4d-d294-475c-b51c-68061435aadf) (Mobbin) | Structure | Type, colour |
| Compact two-line search rows with a close control | [Ferndesk](https://mobbin.com/screens/59f05a71-36d4-4f70-b956-cd5bc8d0f98d) (Mobbin) | Row anatomy | Chrome |
| Search-first and serif-accent docs, considered and not used | [Slack help](https://mobbin.com/sites/sections/1efe57f2-768d-4d54-9f83-cf3606d30555), [ReadMe](https://mobbin.com/sites/sections/6f579ab9-de76-40fe-aac5-06d5891ba595) (Mobbin) | none | all |

## Cards and phone navigation (26 Dec 2026)

Owner decisions: long lists are card grids (two columns on a phone, one for
Projects); each section keeps a heading and at most one line; the landing page
has its rail on the right and the phone header up to 1023px. These replace the
earlier no-cards, flat-row and header-bar rules.

References checked in Mobbin and Refero before design:

| Decision | Reference | Taken | Left |
|---|---|---|---|
| Two-column name tiles on a phone | [GoPay help](https://mobbin.com/screens/36e0db54-ed62-4561-a3fe-2829fde4db6b), [Qantas help](https://mobbin.com/screens/4e657fc5-fdad-4895-8c37-ccb58c2105f8) (Mobbin) | Tile anatomy | Icons, colour fills |
| Card grid on wide screens | [Midday apps](https://mobbin.com/screens/03313f42-04ef-4481-80db-96429e4a63c7), [Figma connectors](https://mobbin.com/screens/fec3834d-94e6-403e-9bb7-7fb9e1125ddb) (Mobbin) | Grid, one line per card | Buttons on cards |
| Project and overview cards | [Instrument](https://refero.design/videos/98abaf20-7131-4e1f-bef1-65037e1deb2a/361749f4-fad9-4d24-92bb-9d8a34a5b746), [Enode docs](https://refero.design/pages/a6941ca4-29a0-41d8-81ad-d7017e360055) (Refero) | Grid rhythm, grouped headings | Imagery |
| Menu button sheet | [Beli menu](https://mobbin.com/screens/85d854a7-ef37-4aca-9850-413f7959edde), [ChatGPT settings](https://mobbin.com/screens/296ac65c-067a-4f7c-87c5-baf37c447495) (Mobbin), [Notion mobile menu](https://refero.design/screens/eac689a9-d8c8-4374-b295-eb904a279a9e) (Refero) | One column of 44px rows, close button, theme and language inside | Row icons, side drawer |
| Icon on a card | [xAI Build feature grid](https://x.ai/build) (Refero section 93e03048-cd90-4ad7-8304-4ea3c1820212) | Small monochrome icon beside a short name | Its borderless three-column layout |

Card spec (design-system `Card`):

- **Outlined**: 1px `border-subtle`, no fill, 8px radius, 12px padding on a
  phone, 16px from 641px, at least 64px high. Hover fills with `surface-card`
  and outlines in the accent. Used for Projects, so they stay the loudest.
- **Flat**: no border, shadow or fill; it inherits the page background. Used
  for About, Notes, Stack and Reading. A flat card with a link underlines its
  title and is clickable as a whole.
- **Picture**: every card has one: the official logo (grey, toned as the Stack
  marks) where the repo has one, otherwise a Phosphor duotone icon (MIT) at
  24px in secondary ink, `aria-hidden`. Cal.com takes a calendar icon: its
  wordmark does not read at 26px.
