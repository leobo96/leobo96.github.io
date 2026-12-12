---
name: Leonardo Bonaventura — personal site
description: >-
  Light-first identity card. Carta page, Nero notte text, Blu Mediterraneo
  accent; dark is a full token remap (Carbone page, Sabbia text, Turchese
  Vivo accent) behind a header toggle, never the default. DM Serif Display
  for headings, Inter for everything else. One vivid element on the whole
  page: the darkened magenta DFW marker.
colors:
  light:
    surface-page: "oklch(0.927 0.018 81.3)"        # Carta #EDE6DA
    surface-card: "oklch(0.854 0.017 79.3)"        # Sabbia pallida #D5CEC3
    surface-dark: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    text-primary: "oklch(0.174 0.013 300.3)"       # Nero notte #110F15
    text-secondary: "oklch(0.404 0.02 52.1)"       # Bruno scuro #52463F
    text-on-dark: "oklch(0.854 0.017 79.3)"        # Sabbia pallida #D5CEC3
    text-muted: "oklch(0.675 0.01 78.3)"           # Grigio pietra #9A9690
    accent-primary: "oklch(0.578 0.125 246.6)"     # Blu Mediterraneo #2F7FBF
    accent-on-dark: "oklch(0.675 0.102 208.5)"     # Turchese Vivo #35A8B8
    vivid-once: "oklch(0.536 0.165 351.7)"         # Magenta scuro #B03A78
    accent-fill: "oklch(0.507 0.106 245.7)"        # Blu scuro #276A9E
    accent-fill-hover: "color-mix(in oklch, #276a9e 88%, black)"  # #1F5A87
    accent-text-small: "oklch(0.507 0.106 245.7)"  # Blu scuro, Carta only
    warm-marker: "oklch(0.634 0.089 50.1)"         # Marrone-arancio #B67A58
    border-subtle: "oklch(0.174 0.013 300.3 / 0.08)"
    border-on-dark: "oklch(0.854 0.017 79.3 / 0.14)"
    toggle-track: "oklch(0.554 0.018 67.4)"        # #7A7168
    toggle-knob: "#ffffff"
  dark:
    surface-page: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    surface-card: "oklch(0.335 0.012 314.7)"       # #39353B, one step lighter
    surface-dark: "oklch(0.22 0.011 319.5)"        # #1D191E, footer darker
    text-primary: "oklch(0.854 0.017 79.3)"        # Sabbia pallida
    text-secondary: "oklch(0.76 0.008 80)"         # #BBB6B1
    text-on-dark: "oklch(0.854 0.017 79.3)"
    accent-primary: "oklch(0.675 0.102 208.5)"     # Turchese Vivo
    accent-text-small: "oklch(0.675 0.102 208.5)"  # blue text remaps to turquoise
    vivid-once: "oklch(0.68 0.131 351)"            # magenta, desaturated ~20%
    accent-fill: "oklch(0.507 0.106 245.7)"        # unchanged from light
    accent-fill-hover: "color-mix(in oklch, #276a9e 88%, black)"
    border-subtle: "oklch(0.854 0.017 79.3 / 0.14)"
    toggle-track: "oklch(0.675 0.01 78.3)"
typography:
  display:
    fontFamily: '"DM Serif Display", Georgia, serif'
    fontWeight: 400
  sans:
    fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif'
    fontWeight: "400 700"   # variable font, self-hosted woff2
  hero:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: 56px          # 48px ≤1024px, 40px ≤640px
    lineHeight: 1.14
    letterSpacing: -0.01em
  section-heading:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: 32px          # 28px ≤640px
    lineHeight: 1.25
  entry-title:
    fontFamily: "{typography.display.fontFamily}"
    fontSize: 24px
    lineHeight: 1.33
  title-line:
    fontFamily: "{typography.sans.fontFamily}"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.33
  body:
    fontFamily: "{typography.sans.fontFamily}"
    fontSize: 17px          # 16px ≤640px
    lineHeight: 1.65
  lead:
    fontFamily: "{typography.sans.fontFamily}"
    fontSize: 20px
    lineHeight: 1.5
  small:
    fontFamily: "{typography.sans.fontFamily}"
    fontSize: 15px
    fontWeight: 500
  label:
    fontFamily: "{typography.sans.fontFamily}"
    fontSize: 14px
    fontWeight: 500
rounded:
  card: 12px
  button: 8px
  pill: 999px
spacing:
  section-y: 96px           # 64px ≤640px
  content-max: 1120px
  container-padding: 24px   # 20px ≤640px
  header-height: 64px
  measure: 65ch             # prose; entry rows cap at 75ch
motion:
  duration-hover: 150ms
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
components:
  header:
    background: "{colors.light.surface-card}"
    borderBottom: "1px solid {colors.light.border-subtle}"
    height: "{spacing.header-height}"
  button-primary:
    background: "{colors.light.accent-fill}"
    backgroundHover: "{colors.light.accent-fill-hover}"
    color: "#ffffff"
    borderRadius: "{rounded.button}"
    minHeight: 48px
    padding: "12px 24px"
  button-secondary:
    background: transparent
    border: "1px solid {colors.light.text-primary}"
    color: "{colors.light.text-primary}"
    borderRadius: "{rounded.button}"
    minHeight: 48px
    padding: "12px 24px"
  entry-row:
    borderBottom: "1px solid {colors.light.border-subtle}"
    paddingBlock: 20px
  vivid-marker:
    background: "{colors.light.vivid-once}"
    width: 40px
    height: 4px
    borderRadius: 2px
  footer:
    background: "{colors.light.surface-dark}"
    color: "{colors.light.text-on-dark}"
    paddingBlock: 48px
  theme-toggle:
    track: "{colors.light.toggle-track}"
    trackOn: "{colors.light.accent-on-dark}"
    knob: "{colors.light.toggle-knob}"
    width: 48px
    height: 28px
    borderRadius: "{rounded.pill}"
---

# DESIGN.md — Leonardo Bonaventura, personal site

Extracted from the built site (`src/styles.css` is the source of truth for
colour, type and spacing; this file records it, it does not fork it).
Context — audience, proof, anti-goals — lives in `PRODUCT.md`.

## Overview

A quiet page: warm paper surface, near-black text, one blue accent, serif
headings. Light is the base version and the best one; dark is an optional
full token remap behind the header toggle, persisted per visitor, never
taken from `prefers-color-scheme`, and absent entirely without JS (the
page stays light and complete). Plain CSS custom properties in oklch, no
Tailwind, fonts self-hosted.

**The Light-First Rule.** Design and review the light theme first; dark is
a faithful remap, not a second page, and no detail exists only in dark.

## Colors

Light: Carta page (`surface-page`), Sabbia header surface
(`surface-card`), Carbone reserved for the footer (`surface-dark`). Text
is Nero notte with Bruno scuro secondary. The accent is Blu Mediterraneo
(`accent-primary`) for large or bold elements; small accent text uses the
darker Blu scuro (`accent-text-small`, Carta only) and filled buttons use
`accent-fill` (white on it: 5.77:1).

Dark remaps every role: Carbone page, one-step-lighter card surface,
darker footer, Sabbia text, secondary text at 7.11:1 on Carbone. On dark
the accent is Turchese Vivo (5.07:1 on Carbone); every blue-text role
remaps to turquoise because Blu scuro as small text fails on dark.
`accent-fill` is the one accent that does not remap.

**The Vivid-Once Rule.** The darkened magenta `vivid-once` (#B03A78,
4.55:1 on Carta; dark remap desaturated ~20%, 4.64:1 on Carbone) appears
exactly once on the page — today the 40×4px marker on the DFW book entry.
Never a background, never together with another vivid, never the original
Magenta DFW #D65A9E as text on light. The darkened value is a conscious,
closed decision (P3 gamut risk known and accepted); do not reopen it
without a new decision.

`warm-marker` and `text-muted` are defined tokens with no current use in
the components; keep them dormant or remove them deliberately, do not
invent uses. Focus ring is `accent-primary` on light, `accent-on-dark`
on dark surfaces, 2px with 2px offset, visible everywhere.

## Typography

DM Serif Display (400 only) for h1–h3 and the footer guiding line; Inter
variable (400–700) for everything else. Headings `text-wrap: balance`,
prose `text-wrap: pretty`, measure capped at 65ch. Hero 56px stepping
down at 1024px and 640px; the title line under it is Inter bold in the
accent. Entry titles are serif 24px with a 14px sans type label.

**The Two-Voice Rule.** Serif carries identity (name, section headings,
entry titles); sans carries information. A new element picks one voice by
that test, never a third family.

## Layout

Single column, 1120px max content, 24px container padding (20px mobile),
96px section rhythm (64px mobile), sticky 64px header on the Sabbia
surface with scroll-spy nav. Sections separated by a 1px rule, entries as
ledger rows (20px block padding, hairline divider, no cards). Mobile
≤640px: nav collapses into a hamburger menu (JS only), type steps down,
nothing reflows into columns — responsive here is recomposition of
rhythm and scale, not a second layout. Print: header static, controls
hidden, external URLs spelled out.

**The Ledger Rule.** Indexes are rows with dividers, never card grids.
Proof is listed, not boxed.

## Elevation & Depth

No shadows anywhere in the built CSS. Depth comes from surface steps
(Carta → Sabbia header → Carbone footer; in dark, page → lighter card →
darker footer) and 1px hairlines at 8% (light) / 14% (dark) alpha.

**The Flat Rule.** If an element needs to stand out, change its surface or
its type, not its shadow.

## Shapes

Radius scale: 12px card (token defined, no card component uses it yet),
8px buttons and menu button, 999px pill for the toggle track, 2px on the
vivid marker, 4px on the focus outline. Inner radius = outer radius −
padding when nesting.

## Components

Header with wordmark, scroll-spy nav (current item bold, 2px accent
underline), theme toggle and mobile menu. Buttons exist in CSS
(primary filled Blu scuro, secondary outline; 48px min height, press
scale 0.97) but no current surface renders one — the identity card has
no call to action; do not add one without a PRODUCT.md decision. Entry
rows, vivid marker, footer and toggle are specified in the frontmatter.
Skip link first in tab order. Touch targets ≥44px. Motion is hover-only
(150ms, ease-out) and collapses under `prefers-reduced-motion`.

## Do's and Don'ts

- Do keep light as the reviewed base; check dark as a remap of the same
  page, accents desaturated, turquoise carrying every accent role.
- Do spend the vivid once, on the element that carries personal taste.
- Do keep prose at 65ch and let whitespace do the grouping.
- Don't add shadows, cards, gradients, icon tiles or a second vivid.
- Don't use Turchese Vivo as text on light, or Blu scuro as small text
  on dark.
- Don't introduce Tailwind, webfont CDNs or a third type family.
- Don't let dark become the default — not from `prefers-color-scheme`,
  not from a stored choice on a first visit.
