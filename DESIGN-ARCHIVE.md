# DESIGN archive: full prose spec

This is the complete `DESIGN.md` as it stood at commit `f954d31`
(16 Dec 2026), before the spec was cut down to a table-first document.
It is a record, not a source of truth, and it is not maintained.
`DESIGN.md` is current; where they differ, `DESIGN.md` and
`src/styles/marginalia.css` win. Search here for the reasoning, pixel
detail and dated decisions that were removed from `DESIGN.md`.

---

---
name: Leonardo Bonaventura — personal site
description: >-
  Light-first identity card as an annotated book (Marginalia, decided
  12 Dec 2026). Carta page, Nero notte text, Blu Mediterraneo accent; dark
  is a full token remap (Carbone page, Sabbia text, Turchese Vivo accent)
  behind a toggle, never the default. Newsreader serif carries the page,
  system mono carries the marginalia rail and labels. The one vivid is the
  darkened magenta signature rule (LB mark + rule + "notes, late").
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
    border-subtle: "oklch(0.174 0.013 300.3 / 0.16)"   # hairlines read
    border-on-dark: "oklch(0.854 0.017 79.3 / 0.24)"
    toggle-track: "oklch(0.554 0.018 67.4)"        # #7A7168, neutral
    toggle-track-on: "oklch(0.43 0.014 67)"        # neutral warm grey, one step darker
    toggle-knob: "{colors.light.surface-page}"  # hollow paper square in light, ink edge (ink-filled read as dark)
    toggle-knob-on: "oklch(0.675 0.102 208.5)"     # Turchese Vivo #35A8B8
  dark:
    surface-page: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    surface-card: "oklch(0.335 0.012 314.7)"       # #39353B, one step lighter
    surface-dark: "oklch(0.255 0.011 319.5)"   # dark slab raised toward Carbone
    text-primary: "oklch(0.854 0.017 79.3)"        # Sabbia pallida
    text-secondary: "oklch(0.76 0.008 80)"         # #BBB6B1
    text-on-dark: "oklch(0.854 0.017 79.3)"
    accent-primary: "oklch(0.675 0.102 208.5)"     # Turchese Vivo
    accent-text-small: "oklch(0.675 0.102 208.5)"  # blue text remaps to turquoise
    vivid-once: "oklch(0.68 0.131 351)"            # magenta, desaturated ~20%
    accent-fill: "oklch(0.507 0.106 245.7)"        # unchanged from light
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
    fontSize: 64px          # clamp(44px, 6vw, 64px)
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.015em
  # No lead: the former "Psychology, then product." subtitle was removed
  # 12 Dec 2026; the job title is the subtitle (title-line below).
  title-line:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: "clamp(21px, 2.6vw, 26px)"  # one step below the 30px section H2
    fontWeight: 600
    lineHeight: 1.3
    color: "{colors.roles.text-primary}"  # ink, not link blue
  hero-line:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 20px
    lineHeight: 1.55
  section-heading:          # protagonist of its section
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 30px          # 27px ≤640px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.01em
    color: "{colors.roles.text-primary}"
  rail-label:               # Elsewhere: mono, secondary like every group label
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 13px
    letterSpacing: 0.14em
    textTransform: uppercase
    color: "{colors.roles.text-secondary}"
    borderTop: "1px dotted {colors.roles.border-subtle}"
  group-heading:            # Projects groups + Stack categories, secondary
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 13px
    fontWeight: 400
    letterSpacing: 0.12em
    textTransform: uppercase
    color: "{colors.roles.text-secondary}"
  entry-title:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 24px          # Notes compact titles 20px, book titles 20px
    fontWeight: 600         # linked titles only; non-link titles 400
    lineHeight: 1.25
  body:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 19px          # 18px ≤640px
    lineHeight: 1.65
  label:                    # captions, disclosure hint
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
  inventory-summary:        # native <details> summary, open by default
    fontFamily: "{typography.serif.fontFamily}"
    fontStyle: italic
    fontSize: 20px
    color: "{colors.roles.text-secondary}"
  signature-mark:
    fontFamily: "{typography.serif.fontFamily}"
    fontWeight: 600
    fontSize: 28px          # rail; 20px hero, 24px collapsed/footer
  signature-note:
    fontFamily: "{typography.serif.fontFamily}"
    fontStyle: italic
    fontSize: 16px          # under the rule; 15px two-line stack in collapsed rail
    color: "{colors.roles.text-secondary}"
  footer:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 14px          # links; colophon serif italic 17px
  ext-icon:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 15px          # ↗ on every external link, one fixed size, never doubled
rounded:
  portrait: 4px             # variant A clean: full frame, hairline, nothing else
  button: 0px   # skip link is a marginal strip, no pill, no buttons
  toggle-plate: 2px         # theme toggle hairline plate (not a pill)
  toggle-knob: 1px          # square knob
  signature-rule: 2px
  focus-outline: 4px
  proof-figure: 0           # listing-poster hairline frame, square corners
spacing:
  section-y: 72px           # About 64, Notes/Letture 56; ≤640px 48/48/44, 32px print
  content-max: 760px        # reading column
  rail-width: 180px         # marginalia sidebar on the right (Leonardo, 15 Dec 2026), full width even at 1025–1100px (gap compresses)
  rail-width-collapsed: 64px  # thin strip: LB signature (note two lines), Open, theme switch, Milan label over value
  page-gap: 64px            # 28px at 1025–1100px
  page-max: 1100px
  container-padding: 28px   # 24px at 1025–1100px, 20px ≤640px
  hero-padding: "72px top, 56px bottom"  # 48/44px ≤1024px
  about-portrait: 216px     # 184px at 1025–1100px, min(240px,66vw) flush left ≤640px (less void)
  about-gap: 44px          # 32px at 1025–1100px
  breakpoints: "1100 / 1024 / 640 / 480 / 430 / 340px + max-height 850/760/640px rail"  # top bar ≤1024px; hero title stacks ≤480px; rail compresses at 850/760/640px tall
motion:
  duration-hover: 150ms     # toggle, skip link
  duration-ledger: 180ms    # entry/stack hover-focus, rail toggle
  duration-rail: 280ms      # grid column + fixed rail left/width transition (rail right of the reading column) on collapse
  duration-reveal: 450ms    # scroll reveal, once; visible by default (see Components, Motion)
  duration-entrance: 500ms  # hero lines, opacity floor 0.4, stagger 0–160ms in 40ms steps
  duration-rule: 500ms      # signature rule draw, 120ms delay
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
  reduced-motion: "all animation/transition off, reveal visible, hover steps none"
borders:
  hairline: "1px solid {colors.roles.border-subtle}"   # sections, mobile bar, proof figure
  ledger: "1px dotted {colors.roles.border-subtle}"    # entries, stack rows, rail Elsewhere label
  portrait: "1px solid color-mix(in oklch, text-secondary 24%, transparent)"
  focus: "2px solid focus-ring, 2px offset, 4px radius"
iconography:
  nav: "none — text labels only, no icons, no numbers"
  external: "↗ in mono, 15px, on every external link; opens in a new tab (target _blank, rel noopener noreferrer)"
  stack-marks: "grayscale official logos in optical size classes, 22-29px; detail under Components"
components:
  rail:
    width: "{spacing.rail-width}"
    position: fixed         # desktop; behaviour under Components, Rail
    collapsible: true       # desktop only; collapsed width {spacing.rail-width-collapsed}
  mobile-bar:
    background: "{colors.roles.surface-page}"
    borderBottom: "1px solid {colors.roles.border-subtle}"
    position: sticky        # ≤1024px, one row; detail under Components, Mobile bar
  favicon:
    source: public/favicon.svg  # LB mark + magenta rule on Carta, apple-touch PNG fallback
  og-image:
    source: public/og.png   # 1200x630, Newsreader, palette, every line centred on the card axis, signature as one unit; scripts/generate-share-assets.py
  entry-row:                # Projects ledger rows; no number, no label
    borderTop: "1px dotted {colors.roles.border-subtle}"
    paddingBlock: 18px
  projects:
    groups: "Product projects (full ledger); AI projects (8 main plugins, compact two-column rows)"
    rows: "{components.entry-row}"
  notes:
    rows: "compact two-column grid (one column ≤640px), 20px titles, 14px block padding (10px ≤640px)"
    unpublished: "true italic 400, secondary ink, no link, no hover state"
  stack:
    favouriteRowPaddingBlock: 11px
    inventory: "native <details>, open by default, text only"
    inventoryRowPaddingBlock: "11px desktop, 14px ≤640px"
    favouriteMark: "26-29px by area and shape; 22/26px on mobile"
    inventoryMark: none     # inventory is text-only throughout
    groups: "two-tool groups in two columns, three-tool in three; two columns on phones"
  architecture-entry:
    kind: "declared interest, not a tool (with developer experience, About opening line)"
    mark: "monochrome marginal line glyph in secondary ink, no brand mark, no external link, full-width row"
  letture:
    rows: "primary/secondary rows, titles h3 at weight 400, pale dotted leader"
    externalLinks: none     # internal section, outside the sidebar; no footer list
  signature:
    mark: LB                    # serif 600, one stacked form everywhere (see Colors, LB Signature Rule)
    rule: "{colors.roles.vivid-once}"  # 28x3px everywhere, under the mark
    note: "notes, late"         # serif italic 16px under the rule, travels with the signature only
  portrait:
    source: public/leonardo.jpg  # LinkedIn photo, full 3:4 frame at 480x640; About plate
    width: "{spacing.about-portrait}"
    borderRadius: "{rounded.portrait}"
    border: "{borders.portrait}"
    treatment: "clean: no shadow, no overlay; light unfiltered, dark slightly saturated; min(240px, 66vw) flush left on mobile"
  proof-figure:
    source: public/cinema-milano.webp  # one listing poster, 104px desktop / 92px mobile; detail under Components, Proof figure
  footer:
    background: "{colors.roles.surface-page}"   # desktop hairline footer; dark slab only ≤1024px
    color: "{colors.roles.text-secondary}"
    paddingBlock: "16px top, 18px bottom (26/30px ≤1024px slab)"  # desktop: hairline + colophon on the reading column left axis
  theme-toggle:
    track: "{colors.roles.toggle-track}"        # neutral in both states
    trackOn: "{colors.roles.toggle-track-on}"   # neutral warm grey, never a turquoise slab
    knob: "{colors.roles.toggle-knob}"          # hollow paper square off (ink edge), filled turquoise on
    knobOn: "{colors.roles.toggle-knob-on}"     # Turchese Vivo on
    width: 36px
    height: 18px
    borderRadius: "{rounded.toggle-plate}"  # marginalia plate + state word (Light/Dark) always visible; phone form is word + square marker
---

# DESIGN.md — Leonardo Bonaventura, personal site

Extracted from the built site (`src/styles/marginalia.css` is the source of truth for
colour, type and spacing; this file records it, it does not fork it).
Source of truth is the TanStack Start app on `main` (`src/`, file routes
`__root` + `index`, static prerender with crawlLinks, no Tailwind);
shipping is from `main` only — prerendered output is copied to the repo
root for GitHub Pages (15 Dec 2026).
Context — audience, proof, anti-goals — lives in `PRODUCT.md`.
Review history lives in `DESIGN-CHANGELOG.md`, not in this spec. The
frontmatter colour and spacing tokens mirror `marginalia.css`; run
`npm run design:sync` after changing a token there (`npm run design:check`
fails on drift, for CI or a pre-push hook).

## Overview

The site as an annotated book (direction A "Marginalia", chosen
12 Dec 2026, with the linked/unpublished signal grafted from direction
B): a measured reading column, a sticky marginalia rail carrying the
section nav and contact routes, entries as plain
rows. Adversarial cuts applied 12 Dec 2026 (68/100 review): hierarchy
restored, decoration removed, promise reduced, inventory open. Warm paper surface, near-black text, one blue accent. Light is
the base version and the best one; dark is an optional full token remap
behind the toggle, persisted per visitor, never taken from
`prefers-color-scheme`, and absent entirely without JS (the page stays
light and complete). Plain CSS custom properties in oklch, no Tailwind,
fonts self-hosted.

**The Light-First Rule.** Design and review the light theme first; dark is
a faithful remap, not a second page, and no detail exists only in dark.

**The Marginalia Rule.** The margin carries real content only — nav
labels, Elsewhere contacts, Milan time. Nothing decorative lives in
the rail (no icons, no numbers, no bracket counts); if a marginal
element has no fact behind it, it goes.

## Colors

### Palette

<!-- design:palette -->
| Token | Light | Dark |
|---|---|---|
| `surface-page` | `oklch(0.927 0.018 81.3)`<br>Carta #EDE6DA | `oklch(0.287 0.011 319.5)`<br>Carbone #2D292E |
| `surface-card` | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida #D5CEC3 | `oklch(0.335 0.012 314.7)`<br>#39353B, one step lighter |
| `surface-dark` | `oklch(0.287 0.011 319.5)`<br>Carbone #2D292E | `oklch(0.255 0.011 319.5)`<br>dark slab raised toward Carbone |
| `text-primary` | `oklch(0.174 0.013 300.3)`<br>Nero notte #110F15 | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida |
| `text-secondary` | `oklch(0.404 0.02 52.1)`<br>Bruno scuro #52463F | `oklch(0.76 0.008 80)`<br>#BBB6B1 |
| `text-on-dark` | `oklch(0.854 0.017 79.3)`<br>Sabbia pallida #D5CEC3 | `oklch(0.854 0.017 79.3)` |
| `accent-primary` | `oklch(0.578 0.125 246.6)`<br>Blu Mediterraneo #2F7FBF | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo |
| `accent-on-dark` | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo #35A8B8 | same as light |
| `vivid-once` | `oklch(0.536 0.165 351.7)`<br>Magenta scuro #B03A78 | `oklch(0.68 0.131 351)`<br>magenta, desaturated ~20% |
| `accent-fill` | `oklch(0.507 0.106 245.7)`<br>Blu scuro #276A9E | `oklch(0.507 0.106 245.7)`<br>unchanged from light |
| `accent-text-small` | `oklch(0.507 0.106 245.7)`<br>Blu scuro, Carta only | `oklch(0.675 0.102 208.5)`<br>blue text remaps to turquoise |
| `border-subtle` | `oklch(0.174 0.013 300.3 / 0.16)`<br>hairlines read | `oklch(0.854 0.017 79.3 / 0.24)` |
| `border-on-dark` | `oklch(0.854 0.017 79.3 / 0.24)` | same as light |
| `toggle-track` | `oklch(0.554 0.018 67.4)`<br>#7A7168, neutral | `oklch(0.52 0.012 72)`<br>neutral, edge survives on Carbone |
| `toggle-track-on` | `oklch(0.43 0.014 67)`<br>neutral warm grey, one step darker | `oklch(0.52 0.012 72)`<br>track stays neutral when on |
| `toggle-knob-on` | `oklch(0.675 0.102 208.5)`<br>Turchese Vivo #35A8B8 | same as light |
<!-- /design:palette -->

Generated from the frontmatter by `npm run design:sync`; do not edit by
hand.

### Roles, light and dark

| Role | Light | Dark | Note |
|---|---|---|---|
| Page | Carta (`surface-page`) | Carbone | |
| Card | Sabbia (`surface-card`) | One step lighter than Carbone | |
| Footer slab | Carbone (`surface-dark`) | Raised toward Carbone | Light: footer only |
| Text | Nero notte | Sabbia | |
| Secondary text | Bruno scuro | 6.66:1 on Carbone | |
| Accent | Blu Mediterraneo, large or bold only | Turchese Vivo, 5.07:1 on Carbone | Every blue-text role becomes turquoise in dark |
| Small accent text | Blu scuro, on Carta only | Turquoise | Blu scuro fails as small text on dark |
| `accent-fill` | Blu scuro, 5.78:1 with white | Does not remap | Text selection only |

The skip link is a marginalia strip: in flow on focus, mono, exactly the
reading column wide, with a dotted hairline and an accent underline and no
fill. It pushes the page and never covers the LB signature.

**Focus ring** is `accent-primary` on light and `accent-on-dark` on dark
surfaces: 2px, 2px offset, visible everywhere.

**The LB Signature Rule** (supersedes the former Vivid-Once count, same
colour and restraint). The signature is the LB mark in serif 600, a short
magenta rule under it, and the italic detail "notes, late" under the
rule. It has one stacked form everywhere; only the mark size changes
with context. There is **one signature per screen**.
- Desktop: the fixed rail head carries it as the clickable running head
  (28×3px rule, kept when collapsed, ≥44px target). The hero copy
  steps aside.
- ≤1024px, where the rail is absent: the hero carries it over the name
  (same 28×3px rule), not clickable. The two copies are never visible
  together with different affordances.
- Footer: the same stacked form on the dark slab, only where the rail is
  absent (≤1024px and print). On desktop the footer is a hairline and
  colophon with no signature, because the rail signature is still on
  screen. The rail height reserves the 63px footer so signature, toggle
  and time are never cut.
- "notes, late" travels with the signature only, never as a colophon
  fragment.
- Favicon and `og:image` carry the same stacked form off-page. The og
  card has no fake rail nav; every line is centred on the card axis
  (signature as one unit, name, ink job title, hero line), optically
  centred by measured ink.
- Print (rail hidden) restores the hero signature.

**The magenta.** The darkened `vivid-once` (#B03A78; 4.55:1 on Carta, and
in dark desaturated about 20%, 4.65:1 on Carbone) exists only as that
rule. Never a background, never text, never a second vivid colour or a
larger magenta shape beside it. The value is a closed decision (P3 gamut
risk known and accepted); do not reopen it without a new decision.

**Letture and the rail** (Leonardo, 12 Dec 2026). Letture is an internal
section outside the sidebar: compact title and author rows, reachable by
scroll and from the mobile bar, with no rail entry and no footer book
list. Scroll-spy hands over to Letture once its heading reaches the upper
viewport or the page foot, so desktop shows no current item instead of a
stale Stack.

**Tokens.** No token is defined without a use (dormant tokens removed
12 Dec 2026). Code wins over this file; where they diverged in the
12 Dec 2026 audit, this file was corrected to the code.

## Typography

Newsreader (OFL, self-hosted subset woff2: 400 text, 600 headings,
400 true italic) carries the whole page. The system mono stack carries
the marginalia: rail, group and category labels, captions.

**Scale**

| Role | Font | Size | Weight | Notes |
|---|---|---|---|---|
| Name (h1) | Serif | clamp 44-64px | 600 | The protagonist |
| Job title | Serif, ink | clamp 21-26px | 600 | One step below the section H2. Ink, not link blue (a false affordance) |
| Section heading | Serif | 30px (27px ≤640px) | 600 | Protagonist of its section; 14px mono over 27px entries was inverted |
| Entry title | Serif | 24px | 600 linked, 400 unlinked | |
| Notes and book titles | Serif | 20px | 400 | Notes are true italic |
| Body | Serif | 19px (18px ≤640px) | 400 | Line height 1.65 |
| Group and category labels | Mono | 13px | 400 | Secondary ink, 0.12em tracking, uppercase |
| Rail | Mono | 14px | 400 | Line height 1.5 |

**Hero text**
- The job title is two nowrap segments joined by a middot separator. At
  ≤522px the joined title stops fitting one line, so the segments stack
  and the separator drops. No middot dangles at a line end or starts one.
- One hero line follows, balanced so no orphan word drops alone on
  mobile. It is 19px at ≤640px, so it takes the full measure on one line
  at 390px instead of a narrow balanced column.
- The Plannix role line follows the same segment rule: one line at
  390px, wrapping between segments at 320px, never after the comma.

**Links**
- Linked entries carry a ↗ signal (15px, opacity 1, ink) to their
  specific artifacts. Stack is included, and the footer at every width.
- One link dialect: every content or external link (entry titles, inline
  prose, Stack names, Elsewhere, footer contacts) shares the same
  underline geometry: 1px, 3px offset, accent rule. Text colour follows
  context.
- Internal nav is the one declared exception: no rule at rest, a 2px
  current-state rule.

**Text**
- Notes titles are true italic 400 with `font-synthesis` off page-wide,
  so there is no faux bold italic.
- Unpublished notes carry no label or number. The section intro declares
  the draft state once instead of repeating "not published yet" per row.
- Index teasers stay scan-length (about 140 characters, two lines).
  Detail lives on the linked page.
- Headings use `text-wrap: balance`, prose `text-wrap: pretty`.

**Typography component (16 Dec 2026; wired into the pages by PR #6).**
`src/components/Typography.tsx` names the type scale as presets and is
now used across the page components (about 44 call sites in 10 files:
Hero, Entries, Stack, Letture, About, Section, SiteHeader, Footer,
MilanTime, ExternalLink). It builds each style from three independent
axes, and each can be overridden per use.

| Axis | Values |
|---|---|
| Preset | `hero`, `title`, `lead`, `body`, `section`, `entryTitle`, `label`, `rail` |
| Size | the preset sizes, plus `mark`, `markSm`, `entryName`, `entryLine`, `navLink`, `bookTitle`, `tiny` |
| Weight | `bold`, `regular` (both serif) |
| Colour scheme | `primary`, `secondary`, `muted`, `accent`, `accent-fill`, `on-dark` |

It does not yet match this file. These mismatches are open, not
decisions:

| Issue | Detail | Checked |
|---|---|---|
| Classes it emits are not defined | It outputs Tailwind-style utilities (`text-text-primary`, `text-[14px]`, `font-serif`). The site has no Tailwind dependency and no stylesheet defines them, so they apply no style | `package.json` and `src/styles` searched, none found. Not checked in a browser |
| Missing token | `text-text-muted` has no counterpart in `marginalia.css`; this file defines no muted text role | Searched |
| Sizes differ from the specs above | `section` is 14px uppercase bold accent (spec: serif 600, 30px, ink); `title` is 21px (spec: clamp 21-26px) | Compared to the code |
| Wrong voice | `label` and `rail` are serif (spec: mono). The Two-Voice Rule below says mono elements stay mono | Compared to the code |

Until the component is rewired to the tokens and these are reconciled,
treat the values in this file and `marginalia.css` as the truth. If the
pages look unstyled in a browser, this is the first place to look.

**The Two-Voice Rule.** Serif is the book (name, job-title subtitle, titles, prose);
mono is the annotation (nav, group labels, captions). A new element picks
one voice by that test, never a third family. No sans anywhere.

## Layout

**Grid.** Two columns on desktop: a `{spacing.rail-width}` fixed rail,
then a `{spacing.content-max}` reading column, with a
`{spacing.page-gap}` gap. The page maxes out at `{spacing.page-max}`
and the grid is centred. Rail and bar behaviour is under Components.

**Spacing**

<!-- design:spacing -->
| Token | Value | Notes |
|---|---|---|
| `section-y` | 72px | About 64, Notes/Letture 56; ≤640px 48/48/44, 32px print |
| `content-max` | 760px | reading column |
| `rail-width` | 180px | marginalia sidebar on the right (Leonardo, 15 Dec 2026), full width even at 1025–1100px (gap compresses) |
| `rail-width-collapsed` | 64px | thin strip: LB signature (note two lines), Open, theme switch, Milan label over value |
| `page-gap` | 64px | 28px at 1025–1100px |
| `page-max` | 1100px |  |
| `container-padding` | 28px | 24px at 1025–1100px, 20px ≤640px |
| `hero-padding` | 72px top, 56px bottom | 48/44px ≤1024px |
| `about-portrait` | 216px | 184px at 1025–1100px, min(240px,66vw) flush left ≤640px (less void) |
| `about-gap` | 44px | 32px at 1025–1100px |
<!-- /design:spacing -->

Generated from the frontmatter by `npm run design:sync`.

**Breakpoints**

| Width | What changes |
|---|---|
| >1100px | Full layout: 180px rail, 64px gap, 28px container padding |
| 1025-1100px | Gap compresses to 28px, portrait 184px, container padding 24px |
| ≤1024px | Rail becomes a one-row sticky top bar. Hero carries the signature. Footer becomes a dark slab |
| ≤640px | Section spacing 48px, hero text 19px, portrait flush left, single-column Notes |
| ≤522px | Job title segments stack and the middot drops |
| ≤480px | Hero title stacks |
| ≤430px, ≤340px | Further narrow-phone adjustments (listed breakpoints); at 320px the bar uses 14px edges and 13px type |

| Viewport height | Rail behaviour |
|---|---|
| <850px | Air compresses; toggle and time stay whole at 720, 768 and 800px |
| <760px | Foot becomes one sticky row |
| <640px | Nav and Elsewhere pair into two columns |
| 480px | Elsewhere still whole, no scrolling needed |
| <480px | One more compression; the whole rail fits at 440px; below that, a More button and scrolling |

```mermaid
flowchart LR
    A["Desktop >1024px<br/>rail + reading column"] -->|"≤1024px"| B["Tablet<br/>sticky top bar"]
    B -->|"≤640px"| C["Phone<br/>one column, 48px sections"]
    C -->|"≤480px"| D["Small phone<br/>hero title stacks"]
    D -->|"320px"| E["Narrowest<br/>14px edges, 6px gaps"]
```

**Rail.**
- The nav index has no heading ("Index" was removed 12 Dec 2026: the
  links explain themselves). The Elsewhere label stays because it names
  what follows.
- Letture is an internal section outside the sidebar. The rail omits it,
  and the mobile bar keeps five labels without Home (Leonardo,
  12 Dec 2026).
- Nav is text only: no icons (the Projects house glyph was the tell) and
  no numbers.
- The theme toggle and Milan time form one foot, pinned to the bottom
  and anchored by a dotted hairline, with a dotted separator between
  the state word and the time. The toggle word and the time share one
  baseline.
- It collapses on desktop: a 44px toggle with `aria-expanded`, persisted
  like the theme, expanded by default and without JS. The reading column
  recentres with a `{motion.duration-rail}` grid transition that
  `prefers-reduced-motion` removes.
- The folded rail is a labelled Sidebar landmark with its body `inert`
  and `aria-hidden`.

**Declared voids.** Empty space is allowed where it is named.
- Tall rail: spare height splits evenly between head/body and body/foot,
  and the internal gap grows with viewport height. It never pools above
  the foot.
- Collapsed rail: the foot anchors at the bottom and the spare height is
  one middle margin. That margin is the folded state; no content fills it.
- Desktop footer: exactly the 63px the rail reserves, hairline across
  the column, colophon on the left axis. Its empty right side is margin.
  Signature, contacts and time are already in the rail, so they are
  never repeated to fill it.

**Scroll position.**
- Anchor landings put every section heading on one line inside the
  scroll-spy band (about 81px desktop, 88px tablet, 85px phone), using a
  per-section `scroll-margin` that offsets section padding. A fragment
  load, a nav click and the first manual scroll then agree on the
  current item.
- A fragment load lands instantly (the boot script suspends smooth
  scroll until it settles). Nav clicks keep the smooth scroll.
- Letture is last and clamped by the page foot. Its heading lands
  visible in the upper viewport with the current item agreeing, and
  extra foot space lands it as high as possible. No invented void forces
  it into the band.

**Sections.** Hairlines separate sections. Each is composed differently
on purpose, because one monotone ledger ran 6197px: About is the photo
plate, Projects the full ledger, Notes a compact two-column grid, Stack
the mark grid with an open inventory, Letture full-column
primary/secondary rows. Quieter sections breathe less.

**At ≤1024px** the rail becomes a one-row sticky top bar on the
reading-column grid.
- Tablet: the five labels group left on one 28px gap. The toggle is
  separated at the right edge by space and a dotted rule, so it never
  reads as a sixth nav item. (A spread layout left 102px nav gaps
  against a 32px toggle gap.)
- At 320px: 14px edges and 7px nav gaps, at the full 13px.
- Five labels plus the theme switch, no name repeated above the h1, no
  hamburger. The nav never disappears.

**Footer.** A colophon on the reading column's left axis, never centred
and never a repeat of name and title.
- Desktop: a hairline and "Set in Newsreader." on the page surface,
  balanced with the headings above it, not stranded at the right edge.
- Where the rail is absent: a dark slab with the full LB signature,
  contacts on one row at 390px (wrapping whole at 320px, 13px type and
  15px arrows, never shrunk to fit) and the colophon. Contact links
  appear only at ≤1024px, never duplicating the rail's Elsewhere.
- Print: rail and bar hidden, external URLs spelled out.

**The No-Decoration Rule** (12 Dec 2026). No nav icons, no section or
entry numbers, no bracket counts, no per-entry labels. The heading and
the group label already name the thing, and every decorative signal
taxed the real ones.
- The rail carries one signal at a time: signature, nav, Elsewhere,
  Milan time.
- No mono text below 13px on desktop, the Fold/Open label included (it
  was 11px).
- Group labels and Elsewhere are mono in secondary ink. Section headings
  are serif in primary ink.

**The Real-Material Rule.** Two anchors, both real: Leonardo's LinkedIn
portrait in About, and one Cinema Milano oggi listing poster as proof
inside its entry. No stock imagery and no decorative images; a third
image needs a fact behind it. The hero stays typographic.

*Portrait.*
- It keeps the original full 3:4 frame, resized and never cropped. In a
  two-column grid it sits left of the copy, with the whole right column
  (heading and copy as one block) centred vertically on the frame.
- On mobile the heading, copy and portrait stack, with the portrait
  flush left under the copy. The plate is min(240px, 66vw), balanced
  against the copy measure (the 208px plate left a 142px void at 390px).
- No caption (removed 12 Dec 2026). About repeats no contact links: the
  rail's Elsewhere carries them, and the footer repeats them only where
  the rail is absent.
- About is the one section whose heading sits inside the content column,
  because the portrait defines the section's measure.
- 4px radius, hairline border, no shadow, overlay or Ken Burns. It loads
  with `fetchpriority="high"`, not lazy, since it sits just below the
  hero.
- Light is unfiltered. Dark keeps the photo saturated (Leonardo,
  15 Dec 2026, superseding the earlier sober desaturation).

*Poster.*
- It is one complete listing poster, not a UI screenshot, and it carries
  no showtime, so the caption says "A poster."
- It is warmed and desaturated so it stops out-shouting the palette, and
  dimmed further in dark. Values are under Components, Proof figure.
- The figure link duplicates the title URL for the mouse only
  (`tabindex="-1"`, `aria-hidden`). The entry title is the one route for
  keyboard and assistive technology.

**The Monochrome Marks Rule.** Third-party tool logos come from the
official sites and stay grayscale (inverted in dark), so brand colours
never enter the palette. Sizes and opacities are under Components,
Stack.
- Tone is normalised per brand on top of the size class, using
  opacity and filter keyed by `data-mark`, checked by screenshot in both
  themes. Pale line marks are darkened in light and lifted in dark
  toward a common grey.
- In dark, solid boxes invert strongly (0.84-0.88) at reduced opacity
  (0.78-0.82). The slab goes light and its glyph dark: legible on
  Carbone without glaring as a pale tile.
- A favourite tool links by its mono name alone: underlined, with the ↗
  signal and a 44px minimum target. The mark beside it is not a second
  target.
- Rows have hairline dividers and one dry line each. Two-tool groups use
  two columns, three-tool groups one three-column row on desktop. On
  mobile the description spans the item under mark and name (127px lines
  ran to five rows), and the third item spans both columns so no grid
  hole opens.
- Architecture interests wrap between middot pairs, never inside one and
  never leaving a middot dangling at a line end.
- Architecture is a declared interest, not a tool: a monochrome
  marginal line glyph in secondary ink (never the one blue logo), no
  brand mark, no external link, full-width row. Developer experience
  stands beside architecture in the About opening line and in the
  Testing & tools favourites.
- Favourite rows are compact (`{components.stack.favouriteRowPaddingBlock}`
  block padding).
- The inventory sits underneath, text-only, because half the rows had no
  clean mark and marks read as missing. Favourites carry the marks. AWS
  services have their own row, and no favourite repeats in the
  inventory. Ledger rows are grouped by category (secondary 400
  categories, ink tools). The order is a marginal index of preferences
  first, the inventory second, never a badge wall.

**The Ledger Rule.** Indexes are rows with dividers, never card grids.
Proof is listed, not boxed.

## Elevation & Depth

Depth comes from surface steps
(Carta page → Carbone footer; in dark, Carbone page → darker footer) and 1px hairlines at 16% (light) / 24% (dark) alpha — visible
as rules, not suggestions (8%/14% read as absent).
No exceptions: the portrait shadow/filter/overlay were removed with
variant A clean.

**The Flat Rule.** If an element needs to stand out, change its surface or
its type, not its shadow — no exceptions, never a precedent for
cards or controls.

## Shapes

Radius scale lives in `rounded:` — portrait, skip-link button, toggle
plate/knob (2px/1px), signature rule, focus outline, proof figure. No card radius:
there are no cards. Inner radius = outer radius −
padding when nesting.

## Components

Token values for each component are in the frontmatter. Behaviour,
sizes and breakpoints are under Component details below.

**Rail and toggle**
- The rail holds the LB signature, a text-label scroll-spy nav (no
  heading, no Letture), Elsewhere under the nav, and the Milan time and
  theme toggle as one foot pinned to the bottom (sticky in a low
  viewport).
- The toggle is a hairline marginalia plate. The knob is a hollow paper
  square with an ink edge when off, and filled turquoise when on. The
  state word is always beside it.
- The desktop collapse control is a mono "Fold rail" / "Open" label with
  a serif chevron on one row in both states. It is plain, never a boxed
  dashboard control, and keeps a 44px target.
- The visible label, accessible name and tooltip share the one Fold/Open
  wording.
- The skip link says "Skip to main content", comes first in tab order and
  moves focus to main.

**Favicon and share image**
- Favicon: the LB mark with the magenta rule on Carta (SVG, with an
  apple-touch PNG fallback).
- `og:image`: a 1200×630 PNG generated from the palette and the
  self-hosted Newsreader subsets (`scripts/generate-share-assets.py`).
  Name as protagonist, job title under it, composition optically
  centred with no empty bottom half.
- The canonical URL is declared once and matches `og:url`.

**Buttons.** None exist in the CSS. The identity card has no call to
action; do not add one without a `PRODUCT.md` decision.

**Touch targets** are ≥44px in both dimensions, including entry title
links, the inline prose link and every nav label (Home was 34px wide,
phone About/Notes/Stack 32px). Padding extends into the surrounding
whitespace with a compensating negative margin, so ledger rhythm, label
positions and the sentence do not move. Nav underlines sit on the label
span, never across the hit padding.

**Motion** (Leonardo, 12 Dec 2026). Everything stops under
`prefers-reduced-motion` and in print. Hover and focus affordance belongs
only to linked entries; unpublished notes stay still.

| Effect | Where | Behaviour | Duration |
|---|---|---|---|
| Hover step | Linked entries | Title steps 3px, hairline darkens | `{motion.duration-ledger}` |
| Hover step | Stack | Name steps 2px, mark wakes from its normalised tone | `{motion.duration-ledger}` |
| Hover | Toggle, skip link | Colour change | `{motion.duration-hover}` |
| Entrance | Hero lines | Rise in order from opacity 0.4, 40ms stagger | `{motion.duration-entrance}` |
| Rule draw | Signature rule | Drawn after a 120ms delay | `{motion.duration-rule}` |
| Scroll reveal | Rows below the viewport | Dim to 0.6, reveal just before entering | `{motion.duration-reveal}` |
| Rail collapse | Grid column and rail | Reading column recentres | `{motion.duration-rail}` |

Scroll reveal is visible by default, because below-fold rows once sat
invisible at rest in dark. An anchor in the URL reveals everything, and a
2s timeout reveals whatever is left, so no row can stay hidden. The
portrait does not move. The title colour transition is synchronised with
the ledger step.

**Live datum.** Milan time is the one live value: mono, one per screen
(rail on desktop, footer where the rail is absent), with a quiet `--:--`
fallback without JS. No bracket counts.

### Component details

Behaviour that used to sit in frontmatter comments, grouped by component.

**Rail** (desktop)
- Aligned to the grid column. Five text-label nav items; Letture is
  outside the sidebar.
- Elsewhere sits under the nav with a 32px gap. The theme toggle and
  Milan time form one foot.
- Height reserves the 63px hairline footer.
- From 850px viewport height the air compresses, so toggle and time stay
  whole at 720, 768 and 800px. (The 786px rail had overflowed at 800 and
  768px and lost the Milan time at 720px.)
- Below 760px the foot becomes one sticky row.
- Below 640px nav and Elsewhere pair into two columns, so Elsewhere is
  whole at 480px tall without scrolling. Targets stay ≥44px.
- Below 480px one more compression applies (signature one size down,
  same form). The whole rail, Instagram included, fits at 440px. Below
  that a real More button in secondary ink and scrolling take over, with
  no fade over the link.
- Collapsed (a 64px strip): the full LB signature (note on two lines,
  ≥44px target), a one-row Open toggle, the theme plate over its state
  word, and the Milan label over its value, all on one left axis.

**Mobile bar** (≤1024px)
- One row on the reading-column grid. Tablet nav is grouped left on 28px
  gaps; the toggle is separated at the right column edge by space and a
  dotted rule.
- Five visible nav labels (no Home) plus the theme switch with its state
  word. No name. At the hero no item is current.
- At 320px: 14px edges, 6px nav gaps, 13px type, -0.11em tracking.

**Stack**

| Mark class | Size | Opacity, light | Opacity, dark |
|---|---|---|---|
| Solid box | 26px | 0.58-0.62 | 0.58-0.64 |
| Glyph | 27-28px (AWS 27px, Architecture 29px) | 0.70-0.78 | 0.70-0.80 |
| Wide mark | 29px | 0.70-0.78 | 0.70-0.80 |

- Mobile scales the classes by 22/26. Solid boxes sit a class below
  glyphs because a solid field carries visual weight by area.
- Marks are official, grayscale and tone-normalised per brand via
  `data-mark`. Dark is sobered: strong inversion at reduced opacity.
- Inventory is a native `<details>`, open by default (Leonardo,
  15 Dec 2026). The summary is ≥44px, visible without JS, with one
  signal only: the Show all / Hide word, no chevron.
- Inventory tools are joined by aria-hidden middots in secondary ink.
  They drop at ≤819px, where rows wrap, so none dangles at a line start.
- Favourites: a group rule runs the full column under the category
  label, with no per-item rules.
- Groups: on phones the description spans the item under mark and name.
  A third item spans both columns, with its name on the siblings' axis.
  Architecture is full width.

**Letture rows**
- Primary and secondary rows across the full reading column. Titles are
  h3 at weight 400: 600 is the weight for protagonists and linked
  titles, and book rows are unlinked ledger entries.
- A pale dotted leader sits inset from the title. It is a guide, not a
  link affordance; the intro declares nothing to click.
- Only known metadata is shown; the missing Wallace title is declared in
  the margin. No end-mark: trimmed trailing space and the footer
  hairline close the page.

**Notes**
- Unpublished notes are declared once in the section intro, with no
  per-entry DRAFT marker. Titles are true italic 400, no faux bold
  (`font-synthesis: none` page-wide).

**Portrait**
- Clean treatment: no shadow, overlay or Ken Burns. Dark mode is
  saturated: brightness(0.94) saturate(1.04) contrast(1.01), with a
  stronger frame hairline (Leonardo, 15 Dec 2026: keep the photo
  saturated with bright dark accents).

**Proof figure**
- One listing poster (not a UI screenshot, no showtime). 184x276 source
  shown at 104px desktop and 92px mobile, never upscaled, so it does not
  outweigh Plannix.
- Poster left, entry text right, tops and bottoms aligned. Title and
  meta, teaser and Code are spread over the poster height, so there is
  no void in the centre. Meta reads "Side project · live".
- Square corners, hairline, lazy loading, mono caption "A poster."
  Light: saturate(0.55) sepia(0.16) contrast(0.97). Dark:
  saturate(0.28) sepia(0.02) brightness(0.78).
- The duplicate figure link has `tabindex="-1"` and `aria-hidden`.

**Footer**
- Desktop: hairline and colophon on the reading column's left axis.
- ≤1024px: the full LB signature and contacts. One row at 390px, wrapping
  whole at 320px with 13px text and 15px arrows. No name or title repeat.

## Do's and Don'ts

- Do keep light as the reviewed base; check dark as a remap of the same
  page, accents desaturated, turquoise carrying every accent role.
- Do keep the magenta to the LB signature rule (rail desktop / hero
  ≤1024px, footer, favicon) and nowhere else; never show the
  hero and rail signatures in the same screen.
- Do keep the reading column at `{spacing.content-max}` and let whitespace do the grouping.
- Don't add shadows, cards, gradients, icon tiles or a second vivid.
- Don't re-add decorative numbering, nav icons, bracket counts or
  per-entry labels; keep the inventory open by default (Leonardo, 15 Dec 2026).
- Don't use Turchese Vivo as text on light, or Blu scuro as small text
  on dark.
- Don't introduce Tailwind, webfont CDNs, a sans, or a third type family.
- Don't put decorative content in the rail, and don't let the subtitle outrank the name.
- Don't let dark become the default — not from `prefers-color-scheme`,
  not from a stored choice on a first visit.

## Appendix — Contrast matrix (computed from oklch tokens)

Bars are scaled to 16:1. The AA line for small text is 4.5:1 (██████ in length).

| Role | On Carta | On Sabbia | On Carbone | On footer |
|---|---|---|---|---|
| text-primary (light) | ███████████████████ 15.34 | ███████████████ 12.19 | — | — |
| text-secondary (light) | █████████ 7.34 | ███████ 5.83 | — | — |
| accent-primary (light, large/bold only) | ████ 3.45 | ███ 2.74 | — | — |
| accent-text-small (light) | ██████ 4.65 | █████ 3.70 | — | — |
| vivid-once (light, rule only) | ██████ 4.55 | █████ 3.61 | — | — |
| text-primary (dark) | — | — | ███████████ 9.17 | ██████████████ 11.12 |
| text-secondary (dark) | — | — | ████████ 6.66 | ██████████ 8.08 |
| accent-primary (dark) | — | — | ██████ 5.07 | ████████ 6.15 |
| vivid-once (dark, rule only) | — | — | ██████ 4.65 | ███████ 5.64 |

White on `accent-fill`: 5.78. Small text roles meet AA (≥4.5) on their
declared grounds; `accent-primary` light and the magenta rule are
large/graphic only, never small text.
