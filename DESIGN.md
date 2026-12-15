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
    border-subtle: "oklch(0.174 0.013 300.3 / 0.16)"  # review87: hairlines read
    border-on-dark: "oklch(0.854 0.017 79.3 / 0.24)"
    toggle-track: "oklch(0.554 0.018 67.4)"        # #7A7168, neutral
    toggle-track-on: "oklch(0.43 0.014 67)"        # neutral warm grey, one step darker
    toggle-knob: "{colors.light.surface-page}"  # hollow paper square in light, ink edge (review85 V07; ink-filled read as dark)
    toggle-knob-on: "oklch(0.675 0.102 208.5)"     # Turchese Vivo #35A8B8
  dark:
    surface-page: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    surface-card: "oklch(0.335 0.012 314.7)"       # #39353B, one step lighter
    surface-dark: "oklch(0.255 0.011 319.5)"       # review86 V08: dark slab raised toward Carbone
    text-primary: "oklch(0.854 0.017 79.3)"        # Sabbia pallida
    text-secondary: "oklch(0.76 0.008 80)"         # #BBB6B1
    text-on-dark: "oklch(0.854 0.017 79.3)"
    accent-primary: "oklch(0.675 0.102 208.5)"     # Turchese Vivo
    accent-text-small: "oklch(0.675 0.102 208.5)"  # blue text remaps to turquoise
    vivid-once: "oklch(0.68 0.131 351)"            # magenta, desaturated ~20%
    accent-fill: "oklch(0.507 0.106 245.7)"        # unchanged from light
    border-subtle: "oklch(0.854 0.017 79.3 / 0.24)"  # review87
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
    color: "{colors.roles.text-primary}"  # ink, not link blue (review-90)
  hero-line:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 20px
    lineHeight: 1.55
  section-heading:          # protagonist of its section (adversarial review)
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
    fontWeight: 600         # linked titles only; non-link titles 400 (review85 V05)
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
  button: 0px               # review86 V03: skip link is a marginal strip, no pill, no buttons
  toggle-plate: 2px         # theme toggle hairline plate (review-90, not a pill)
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
  about-portrait: 216px     # 184px at 1025–1100px, min(240px,66vw) flush left ≤640px (review79, less void)
  about-gap: 44px          # 32px at 1025–1100px
  breakpoints: "1100 / 1024 / 640 / 480 / 430 / 340px + max-height 850/760/640px rail"  # top bar ≤1024px; hero title stacks ≤480px; rail compresses from 850px tall (review94)
motion:
  duration-hover: 150ms     # toggle, skip link
  duration-ledger: 180ms    # entry/stack hover-focus, rail toggle
  duration-rail: 280ms      # grid column + fixed rail left/width transition (rail right of the reading column) on collapse
  duration-reveal: 450ms    # scroll reveal once, opacity floor 0.6 (review-90 low-risk); visible by default, JS dims only below-viewport rows, reveals before entry, anchor+2s timeout fallbacks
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
  nav: "none — text labels only, no icons, no numbers (adversarial review)"
  external: "↗ mono, one fixed 15px size on all external links, margin gap (no underlined space), target _blank, rel noopener noreferrer; internal anchor links stay same-tab"
  stack-marks: "optical classes by area/shape (review-90), extremes compressed (review86 V02): range 26-29px, light opacity: solid boxes 0.58-0.62, glyph/wide 0.70-0.78; dark boxes 0.58-0.64, glyph/wide 0.70-0.80 (review91 V03: solid field carries weight by area) — solid boxes 26px, glyphs 27-28px, wide 29px, AWS 27px, Architecture glyph 29px; mobile scales 22/26; official, grayscale, tone normalised per brand via data-mark, screenshot-verified light and dark; dark sobered: strong inversion at reduced opacity, legible without glaring; inventory text-only, no marks"
components:
  rail:
    width: "{spacing.rail-width}"
    position: fixed         # aligned to the grid column; text-label nav (5 items; Letture outside the sidebar), Elsewhere under the nav (32px gap), theme toggle + Milan time as one rail foot; height reserves the 63px hairline footer; from 850px viewport height air compresses (review94: toggle + Milan time visible whole at 720/768/800px), below 760px the foot (toggle + Milan time) becomes one sticky row, below 640px nav/Elsewhere pair into two columns so Elsewhere stays visible whole at 480px without scrolling (review79, targets >=44px; below 480px one more compression (signature one size down, same form) fits the whole rail incl. Instagram at 440px, real More button in secondary ink + scroll below that, no fade over the link — review90 V01/V02)
    collapsible: true       # desktop; collapsed 64px strip keeps full LB signature (note stacked two lines, >=44px target), one-row Open toggle, theme plate over state word, Milan label over value — one left axis (review87)
  mobile-bar:
    background: "{colors.roles.surface-page}"
    borderBottom: "1px solid {colors.roles.border-subtle}"
    position: sticky        # ≤1024px, one row on the reading-column grid: tablet nav grouped left on 28px gaps, toggle separated at the right column edge by space + dotted rule (review79, phone too review94); 5 visible nav labels (no Home) + theme switch with state word, no name; at the hero no item is current; 320px: 14px edges, 6px nav gaps, 13px type, -0.11em tracking
  favicon:
    source: public/favicon.svg  # LB mark + magenta rule on Carta, apple-touch PNG fallback
  og-image:
    source: public/og.png   # 1200x630, Newsreader, palette, every line centred on the card axis, signature as one unit (review85 V07); scripts/generate-share-assets.py
  entry-row:                # Projects ledger rows; no number, no label
    borderTop: "1px dotted {colors.roles.border-subtle}"
    paddingBlock: 18px
  projects:
    groups: "Product projects (full ledger) / AI projects (8 main plugins, compact two-column rows, marketplace linked in group intro), mono secondary group headings"
    rows: "{components.entry-row}"
  notes:
    rows: "compact two-column grid (one column ≤640px), 20px titles, 14px block padding (10px ≤640px)"
    unpublished: "draft state declared once in the section intro, no per-entry DRAFT marker; true italic 400 secondary titles (review79, no faux bold; font-synthesis none page-wide), no link, no hover affordance"
  stack:
    favouriteRowPaddingBlock: 11px
    inventory: "native <details>, open by default (Leonardo 15 Dec 2026), summary >=44px, no-JS visible, one signal only — Show all/Hide word, no chevron (review86 V06); complete stack visible, toggle stays; tools joined by aria-hidden middot separators in secondary ink (review91 V04), dropped <=819px where rows wrap so none dangles at a line start"
    inventoryRowPaddingBlock: "11px desktop, 14px ≤640px"
    favouriteMark: "optical classes 26-29px by area/shape (review90); mobile scale 22/26; group rule full column under the category label, no per-item rules (review85 V03)"
    inventoryMark: none     # inventory is text-only throughout
    groups: "two-tool two columns, three-tool three columns desktop; mobile two columns, description spans the item under mark+name (review79), third item spans both (review90): name on the siblings axis, description at the full item width under mark+name at every phone width, Architecture full width"
  architecture-entry:
    kind: "declared interest, not a tool (with developer experience, About opening line)"
    mark: "monochrome marginal line glyph in secondary ink, no brand mark, no external link, full-width row"
  letture:
    rows: "primary/secondary rows across the full reading column, titles h3 at weight 400 (review91 V02: 600 is protagonist/linked weight, book rows are unlinked ledger entries), pale dotted leader inset from the title (review94: guide, not link affordance — intro declares nothing to click); only known metadata, missing Wallace title declared in the margin; no end-mark (review86 V05) — trimmed trailing space and the footer hairline close the page"
    externalLinks: none     # internal section, outside the sidebar; no footer list
  signature:
    mark: LB                    # serif 600; ONE stacked form everywhere (review-90): rail head desktop / hero ≤1024px (one per screen), footer ≤1024px + print, favicon, og:image
    rule: "{colors.roles.vivid-once}"  # 28x3px everywhere, under the mark
    note: "notes, late"         # serif italic 16px under the rule, travels with the signature only
  portrait:
    source: public/leonardo.jpg  # LinkedIn photo, full 3:4 frame at 480x640; About plate
    width: "{spacing.about-portrait}"
    borderRadius: "{rounded.portrait}"
    border: "{borders.portrait}"
    treatment: "variant A clean — no shadow, no overlay, no Ken Burns; light unfiltered, dark saturated brightness(0.94) saturate(1.04) contrast(1.01) with a stronger frame hairline (Leonardo 15 Dec 2026: keep photo saturated with bright dark accents); mobile min(240px,66vw) flush left (review79)"
  proof-figure:
    source: public/cinema-milano.webp  # one listing poster (not a UI screenshot, no showtime), 184x276 source displayed 104px desktop / 92px mobile (review85: smaller plate so it stops outweighing Plannix), never upscaled; poster left, entry text right, tops AND bottoms aligned — title+meta, teaser and Code distributed over the poster height, no centre void (review94; meta Side project · live); square corners, hairline, lazy, mono caption "A poster.", light saturate(0.55) sepia(0.16) contrast(0.97), dark saturate(0.28) sepia(0.02) brightness(0.78); duplicate figure link tabindex=-1 aria-hidden
  footer:
    background: "{colors.roles.surface-page}"   # desktop hairline footer (review-90); dark slab only ≤1024px
    color: "{colors.roles.text-secondary}"
    paddingBlock: "16px top, 18px bottom (26/30px ≤1024px slab)"  # hairline + colophon on the reading column LEFT axis desktop; full LB signature + contacts ≤1024px (one row 390px, wrap whole 320px at 13px/15px arrows, review79); no name/title repeat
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

Extracted from the built site (`src/styles.css` is the source of truth for
colour, type and spacing; this file records it, it does not fork it).
Context — audience, proof, anti-goals — lives in `PRODUCT.md`.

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
light and complete). Plain CSS custom properties in oklch, Tailwind CSS v4 utility layer, fonts self-hosted.

**The Light-First Rule.** Design and review the light theme first; dark is
a faithful remap, not a second page, and no detail exists only in dark.

**The Marginalia Rule.** The margin carries real content only — nav
labels, Elsewhere contacts, Milan time. Nothing decorative lives in
the rail (no icons, no numbers, no bracket counts); if a marginal
element has no fact behind it, it goes.

## Colors

Light: Carta page (`surface-page`), Sabbia surface
(`surface-card`), Carbone reserved for the footer (`surface-dark`). Text
is Nero notte with Bruno scuro secondary. The accent is Blu Mediterraneo
(`accent-primary`) for large or bold elements; small accent text uses the
darker Blu scuro (`accent-text-small`, Carta only); `accent-fill`
(white on it: 5.78:1) survives only in selection; the skip link is a
Marginalia strip (review86 V03): in-flow on focus, mono annotation,
its box exactly the reading column (review85 V02), dotted hairline,
accent underline, no fill —
it pushes the page and never covers the LB signature.

Dark remaps every role: Carbone page, one-step-lighter card surface,
footer slab raised toward Carbone (review86 V08), Sabbia text, secondary text at 6.66:1 on Carbone. On dark
the accent is Turchese Vivo (5.07:1 on Carbone); every blue-text role
remaps to turquoise because Blu scuro as small text fails on dark.
`accent-fill` is the one accent that does not remap.

**The LB Signature Rule** (supersedes the former Vivid-Once count, same
colour and restraint). The signature is the LB mark in serif 600, a short
magenta rule under it, and the italic detail "notes, late" under the
rule — ONE stacked form everywhere (review-90), only the mark size
changes with context. It recurs, measured,
with **one signature per screen** (review-cento N-01): on desktop the
fixed rail head carries it as the clickable running head (28×3px rule,
kept when collapsed, ≥44px target) and the hero frontispiece copy steps aside; at
≤1024px, where the rail is absent, the hero carries it over the name
(same 28×3px rule) and it is not clickable — the two copies are never
co-visible with divergent affordance. The footer signature (same
stacked form, on the dark slab) completes the page where the rail
is absent (≤1024px and print); on desktop the footer is a hairline
plus colophon on the page surface (review-90) with no signature
fragment, because the fixed rail signature is still on screen when
the footer arrives — one signature per screen holds at the page
foot too, and the rail height reserves the 63px footer so
signature, toggle and time are never cut. "notes, late" travels
with the signature only, never as a colophon fragment. Favicon and
og:image carry the same stacked form off-page; the og card has no
fake rail nav (review86 V09) — every line centred on the card axis
(review85 V07): signature as one unit, name, ink job title, hero
line, optically centred by measured ink.
Letture is an internal section outside the sidebar (Leonardo,
12 Dec 2026): compact title—author rows, reachable by scroll and from
the mobile bar; no rail entry, no footer book list; scroll-spy hands over to Letture once its heading reaches the upper viewport or the page foot, so desktop shows no current item instead of a stale Stack (review-90). Print (rail
hidden) restores the hero signature. The darkened magenta `vivid-once` (#B03A78,
4.55:1 on Carta; dark remap desaturated ~20%, 4.65:1 on Carbone) exists
only as that rule: never a background, never text, never a second vivid
colour or a larger magenta shape beside it. The darkened value is a
conscious, closed decision (P3 gamut risk known and accepted); do not
reopen it without a new decision.

Dormant tokens were removed 12 Dec 2026 (review finding): no token is defined without a use. Code wins over this file: where they
diverged in the 12 Dec 2026 audit, this file was corrected to the code. Focus ring is `accent-primary` on light, `accent-on-dark`
on dark surfaces, 2px with 2px offset, visible everywhere.

## Typography

Newsreader (OFL, self-hosted subset woff2: 400 text, 600 headings,
400 true italic) carries the whole page; the system mono stack carries
the marginalia — rail, group/category labels, captions. Section
headings are serif 600 at 30px, protagonists of their sections
(adversarial review: 14px mono over 27px entries was inverted);
entry titles sit below at 24px, Notes and book titles at 20px,
group/category labels mono 13px in secondary ink.
The name is the protagonist (h1, 600, clamp 44–64px); the exact job
title is the subtitle under it, serif 600 ink at clamp 21–26px (not link blue — review-90 false affordance) (one step below the section H2), in
two nowrap segments joined by a middot separator span: at ≤522px
the segments stack (review90: the joined title stops fitting one line there) and the separator drops, so no middot dangles
at a line end or starts a line (review87), followed by one hero
line, balanced so no orphan word drops alone on mobile
(review79; 19px ≤640px so it takes the full measure on one
line at 390px instead of a narrow balanced column — review90). The Plannix role line follows the same segment rule — one
line at 390px, wrapping between segments at 320px, never after
the comma. Linked entries carry a ↗ signal (15px, opacity 1,
ink — Stack included, review87; footer included at every width,
review79)
to their specific artifacts. One link dialect (review79): every
content/external link — entry titles, inline prose, Stack names,
Elsewhere, footer contacts — shares the same underline geometry
(1px, 3px offset, accent rule); text colour follows context, and
internal nav is the one declared exception (no rule at rest, 2px
current-state rule). Notes titles are true italic 400 with
font-synthesis off page-wide — no faux bold italic (review79). unpublished notes carry no label or
number — the section intro declares the draft state once instead of
repeating "not published yet" on every row. Index teasers stay scan-length (≤ ~140
characters, two lines); detail lives on the linked page. Headings
`text-wrap: balance`, prose `text-wrap: pretty`.

**The Two-Voice Rule.** Serif is the book (name, job-title subtitle, titles, prose);
mono is the annotation (nav, group labels, captions). A new element picks
one voice by that test, never a third family. No sans anywhere.

## Layout

Two columns on desktop: `{spacing.rail-width}` fixed rail (aligned
to the reserved grid column) +
`{spacing.content-max}` reading column, `{spacing.page-gap}` gap,
`{spacing.page-max}` page max, grid centred. The rail index carries no heading
("Index" removed 12 Dec 2026 — the links explain themselves; the
Elsewhere label stays because it names what follows. Letture is an
internal section outside the sidebar: the rail omits it, the mobile
bar keeps five labels without Home, per Leonardo 12 Dec 2026).
Elsewhere sits under the nav; the theme toggle and Milan time form
one rail foot pinned to the bottom, anchored by a dotted hairline,
with a dotted separator between the toggle state word and the time
(review86 V07; the bar form keeps its dotted border-left before the
toggle, Fold is dotted-separated from the signature). Declared voids, mitigated (review91 V06): tall-rail spare height
splits evenly between head/body and body/foot and the internal
gap grows with viewport height, instead of pooling above the
foot; collapsed, the foot anchors at the rail foot and the spare
height is one declared middle margin between head and foot — the
margin is the folded state, no invented content fills it. The
desktop footer band is exactly the 63px the rail reserves,
hairline across the full column, colophon on the left axis; its
empty right is margin (signature/contacts/time already on screen
in the rail, never repeated to fill it). From 850px viewport height the air
compresses (review94 — the 786px rail already overflowed at
800/768px and lost the Milan time at 720px); below 760px the
foot becomes one row; below 640px nav and
Elsewhere pair into two columns, so Elsewhere is visible whole at
480px tall with no scrolling to discover contacts (review79 —
before, it hid behind the pinned foot). Targets stay ≥44px, the
signature keeps its form; below 480px one more compression fits the
whole rail (Instagram included) at 440px, and below that it scrolls
with a real More button in secondary ink over the pinned foot, no fade over the Instagram link (review90 V01/V02). The folded rail
is a labelled Sidebar landmark with its body inert + aria-hidden
(review85 V06); toggle word and Milan time share one baseline in the
row foot (review85 V07). Anchor landings put every section
heading on one line inside the scroll-spy band (~81px desktop,
~88px tablet, ~85px phone, per-section scroll-margin compensating
section padding), so fragment load, nav click and first manual
gesture agree on the current item (review87); a fragment load
lands instantly (smooth scroll suspended by the boot script
until settled), nav clicks keep the smooth scroll. Letture, the
last section, is clamped by the page foot: its heading lands
visible in the upper viewport with the current item agreeing, and
extra foot breathing lands it as high as possible — no invented
void to force it into the band (review79). Nav is text
only — no icons (the Projects house glyph was the tell), no numbers. It is collapsible on desktop (toggle 44px, aria-expanded, persisted like
the theme, expanded by default and without JS): collapsed it is a `{spacing.rail-width-collapsed}`
strip keeping the full LB signature (note stacked in two lines),
the one-row Open toggle, the theme switch and Milan time (label
over value) on one left axis, and
the reading column recentres with a `{motion.duration-rail}` grid transition that
prefers-reduced-motion removes. Sections separated by hairlines with
serif protagonist headings, and composed differently on purpose
(adversarial review: one monotone ledger for 6197px): About is the
photo plate, Projects the full ledger, Notes a compact two-column
grid, Stack the mark grid with open inventory, Letture full-column
primary/secondary rows; quieter sections breathe less. At ≤1024px the rail becomes a one-row
sticky top bar on the reading-column grid — on tablet the five
labels group at the left on one 28px gap and the theme toggle is
separated at the right edge by space and a dotted marginal rule,
never reading as a sixth nav item (review79; the spread layout
left 102px nav gaps against a 32px toggle gap); at 320px, 14px
edges and 7px nav gaps at the full 13px. Five visible section
labels (no Home) plus theme switch, no name repeated above the
h1, no hamburger, the nav never disappears. The footer is a colophon aligned to the
reading column's left axis (desktop: hairline + "Set in
Newsreader." on the page surface, balanced with the headings
above it, not stranded at the right edge — review87;
where the rail is absent: dark slab with the full LB signature,
contacts on one row at 390px wrapping whole at 320px (13px type, 15px arrows — never shrunk to fit, review79), and the colophon; contact links only
≤1024px, never duplicating the rail Elsewhere), never centred and
never a repeat of name and title. Print: rail and bar
hidden, external URLs spelled out.

**The No-Decoration Rule** (adversarial review, 12 Dec 2026). No nav
icons, no section/entry numbers, no bracket counts, no per-entry
labels: the heading and the group label already name the thing, and
every decorative signal taxed the real ones. The rail carries one
signal at a time — signature, nav, Elsewhere, Milan time. No mono
measure below 13px on desktop, the Fold/Open toggle label included
(it was 11px). Group/category labels and Elsewhere are mono
secondary; section headings carry primary ink in serif.

**The Real-Material Rule.** Two anchors, both real: Leonardo's LinkedIn
portrait in About, left of the path copy in a two-column grid (one
column on mobile, portrait flush left under the copy), and one Cinema
Milano oggi listing poster inside its entry as proof (lazy, hairline,
mono caption, no mockup chrome). The hero stays
typographic. The portrait keeps the original full 3:4 frame — resized,
never cropped — with the whole right column (section heading + copy,
as one block) centred vertically on the photo frame. The
portrait carries no caption (removed 12 Dec 2026), and About repeats
no contact links (rail Elsewhere carries them; the footer repeats
them only where the rail is absent). About is the
one section whose heading sits inside the content column rather than
above it, because the portrait defines the section's measure; mobile
stacks heading, copy, portrait. Variant A clean (adversarial review):
4px radius, hairline border, no shadow, no overlay, no Ken Burns
(fetchpriority high, not lazy: it sits just below the hero); light
unfiltered, dark keeps the photo saturated at brightness(0.94)
saturate(1.04) contrast(1.01) (Leonardo 15 Dec 2026, superseding the
sober desaturation of review91 V03).
Mobile plate is min(240px, 66vw) flush left (review79: the 208px
plate left a 142px void at 390px), balanced against the copy
measure.
The Cinema image is one complete listing poster — not a UI
screenshot and it carries no showtime, so the caption says "A poster." The 184×276 source is displayed at 104px (92px mobile, review85 hierarchy vs Plannix),
never upscaled, square corners, poster left with the entry text in
the column to its right, tops and bottoms aligned: title+meta,
teaser and the Code link distribute over the poster height so
no void opens in the middle of the text column (review94); warmed and desaturated so it stops
out-shouting the palette, dimmed further in dark. The
figure link duplicates the title URL for the mouse only
(tabindex=-1, aria-hidden); the entry title is the one route for
keyboard and AT. No stock, no decorative imagery;
a third image needs a fact behind it.

**The Monochrome Marks Rule.** Third-party tool logos come from the
official sites, are shown in optical classes by area and shape
(review-90): extremes compressed (review90): solid boxes 26px so they stop
reading as slabs, wide marks 29px so their glyph survives,
glyphs 27–28px, AWS 27px for its wordmark, Architecture glyph
29px — a 26–29px range; opacity by class (review91 V03): solid
boxes 0.58–0.62 light / 0.58–0.64 dark (a solid field carries
weight by area, so at glyph opacity it still read as a slab),
glyph/wide marks 0.70–0.78 light / 0.70–0.80 dark;
mobile scales every class by 22/26. Grayscale (inverted in dark),
never bringing brand colours into the palette. Tone is normalised
per brand on top of the class size (opacity/filter keyed by
`data-mark`, screenshot-verified in both themes): pale line marks
are darkened in light and lifted in dark toward the common grey;
solid boxes sit a class below glyphs (opacity 0.58–0.62, review91 V03); in dark
they invert strongly (0.84–0.88) at reduced opacity (0.78–0.82,
review79 sobered), so the slab goes light and its glyph dark —
legible on Carbone without glaring as a pale tile. Each favourite tool links by its mono name alone (underlined,
↗ signal, 44px-minimum target); the mark beside it is not a silent
second target. One dry line; rows with hairline dividers; two-tool
groups in two columns, three-tool groups in one three-column row
desktop and, on mobile, two columns with the description spanning
the item under mark and name (review79: 127px lines ran to five
rows) and the third item spanning both with its description at
the full item width under mark+name (review90), so no grid
hole opens and no description runs narrow beside a void. Architecture interests wrap between
middot segment pairs, never inside one and never leaving a middot
dangling at a line end. The Architecture
favourite is a declared interest, not a tool: monochrome marginal
line glyph in secondary ink (never the one blue logo), no
brand mark, no external link, full-width row. Developer experience
stands beside architecture in the About opening line and in the
Testing & tools favourites. Favourite rows are
compact (`{components.stack.favouriteRowPaddingBlock}` block padding). Underneath, the rest of the inventory is
in a native `<details>`, open by default (Leonardo, 15 Dec 2026:
not collapsed; toggle stays) — keyboard/AT accessible,
visible without JS; inside,
compact ledger rows by category (secondary 400 categories, ink tools — review86 hierarchy), TEXT-ONLY throughout — half the
rows had no clean mark, so marks read as missing; the favourites
above carry the marks, the inventory is a plain list, AWS services
included in their own row. No favourite duplicates in
the inventory. A marginal index of preferences first, inventory second
— not a badge wall.

**The Ledger Rule.** Indexes are rows with dividers, never card grids.
Proof is listed, not boxed.

## Elevation & Depth

Depth comes from surface steps
(Carta page → Carbone footer; in dark, Carbone page → darker footer) and 1px hairlines at 16% (light) / 24% (dark) alpha — visible
as rules, not suggestions (review87; 8%/14% read as absent).
No exceptions: the portrait shadow/filter/overlay were removed with
variant A clean.

**The Flat Rule.** If an element needs to stand out, change its surface or
its type, not its shadow — no exceptions, never a precedent for
cards or controls.

## Shapes

Radius scale lives in `rounded:` — portrait, skip-link button, toggle
plate/knob (2px/1px, review-90), signature rule, focus outline, proof figure. No card radius:
there are no cards. Inner radius = outer radius −
padding when nesting.

## Components

Marginalia rail (LB signature, text-label scroll-spy nav without
heading or Letture, Elsewhere under the nav, Milan time and
theme toggle as one foot pinned to the bottom (sticky in a low
viewport, review87) — hairline marginalia plate,
hollow paper knob off (ink edge), turquoise filled on, state word always beside it (review85 V07) —
desktop collapse toggle: a mono "Fold rail"/"Open" label
and serif chevron on one row in both states, plain, never a boxed
dashboard control, 44px target kept; visible label, accessible
name and tooltip share the one Fold/Open rail wording, and the
skip link says "Skip to main content" and moves focus to main
(review94) and its one-row mobile top-bar form are
specified in the frontmatter. Favicon is the LB mark with the magenta rule on Carta
(SVG, apple-touch PNG fallback); og:image is a 1200×630 PNG generated
from the palette and the self-hosted Newsreader subsets
(scripts/generate-share-assets.py), name protagonist, job title
under it, composition optically centred with no empty bottom
half (review87). Buttons no longer exist in CSS — the
identity card has no call to action; do not add one without a
PRODUCT.md decision. Entry rows, portrait, proof figure, footer and toggle are
specified in the frontmatter. Skip link first in tab order. Touch
targets ≥44px in BOTH dimensions — entry title links, the inline
prose link and every nav label included (review91 V01: Home was
34px wide, phone About/Notes/Stack 32px): via padding into the
surrounding whitespace with compensating negative margin so the
ledger rhythm, label positions and the sentence do not move;
nav underlines sit on the label span, never across hit padding.
Canonical URL declared once, matching og:url (review91 V05). Ledger hover/focus affordance belongs
only to linked entries; unpublished notes stay still, and the title
colour transition is synchronised with the `{motion.duration-ledger}` step. Motion (Leonardo, 12 Dec 2026, Refero/Higgsfield proposals 1-4 in
CSS): ledger micro-interactions on hover/focus for linked entries
only (title steps 3px, hairline darkens, `{motion.duration-ledger}`; Stack
reduced — name steps 2px, mark wakes from its normalised tone); a
sober typographic entrance (hero lines rise in order from an opacity
floor of 0.4, 40ms stagger steps, magenta signature rule drawn).
Scroll reveal is visible by default (adversarial review: below-fold
rows sat invisible at rest in dark): JS dims only rows strictly
below the viewport to a low-risk 0.6 floor, reveals rows just
before they enter, an anchor in the URL reveals everything, and a
2s timeout fallback reveals whatever is left — no row can stay
hidden or read as missing (review-90). The
portrait does not move. The marginalia carries one live datum —
Milan time, mono, one per screen (rail on desktop, footer where the
rail is absent), quiet `--:--` fallback without JS. No bracket
counts. Everything
stops under `prefers-reduced-motion` and in print.

## Appendix — Contrast matrix (computed from oklch tokens)

| Role | On Carta | On Sabbia | On Carbone | On footer |
|---|---|---|---|---|
| text-primary (light) | 15.34 | 12.19 | — | — |
| text-secondary (light) | 7.34 | 5.83 | — | — |
| accent-primary (light, large/bold only) | 3.45 | 2.74 | — | — |
| accent-text-small (light) | 4.65 | 3.70 | — | — |
| vivid-once (light, rule only) | 4.55 | 3.61 | — | — |
| text-primary (dark) | — | — | 9.17 | 11.12 |
| text-secondary (dark) | — | — | 6.66 | 8.08 |
| accent-primary (dark) | — | — | 5.07 | 6.15 |
| vivid-once (dark, rule only) | — | — | 4.65 | 5.64 |

White on `accent-fill`: 5.78. Small text roles meet AA (≥4.5) on their
declared grounds; `accent-primary` light and the magenta rule are
large/graphic only, never small text.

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
- Don't put decorative content in the rail, and don't let the subtitle outrank the name.
- Don't let dark become the default — not from `prefers-color-scheme`,
  not from a stored choice on a first visit.

## Implementazione

- Token in `oklch` come proprietà CSS custom, niente webfont CDN, una sola famiglia serif più mono di sistema.
- Tailwind CSS v4 è usato come layer di utilità (classi utility); i token restano proprietà CSS custom in oklch.
- Tema gestito con `data-theme` + toggle (luce di default, dark mai derivato da `prefers-color-scheme`).

## Decisioni documentate (non implementate)

Queste decisioni sono state valutate e scartate: il design resta com'è, le scelte sono solo documentate.

- **Hero:** una sola riga lead (non due). La seconda riga "Psychology background applied to product work." non viene aggiunta; l'hero resta tipografico con una sola lead.
- **About:** `PERSONAL_LINES` reso per indice (`PERSONAL_LINES[0]` / `PERSONAL_LINES[1]`); la seconda entrée (`PERSONAL_LINES[1]`, non definita) renderizza un paragrafo vuoto, lasciata com'è.
- **Rail:** larghezza collassata a 56px (`--space-rail-width-collapsed`) non applicata; il rail resta 180px. "notes, late" e il testo del bottone non vengono nascosti nello stato collassato.
- **Mobile:** `main` mantiene `max-width 760px` anche su mobile (nessun `max-width none`).
