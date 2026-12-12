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
  lead:
    fontFamily: "{typography.serif.fontFamily}"
    fontStyle: italic
    fontSize: 28px          # 24px ≤640px, under the name
    lineHeight: 1.3
  title-line:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.4
  section-heading:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 14px
    letterSpacing: 0.14em
    textTransform: uppercase
  entry-title:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 27px          # 24px ≤640px
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "{typography.serif.fontFamily}"
    fontSize: 19px          # 18px ≤640px
    lineHeight: 1.65
  label:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 13px
    letterSpacing: 0.12em
    textTransform: uppercase
  rail:
    fontFamily: "{typography.mono.fontFamily}"
    fontSize: 14px
    lineHeight: 1.5
rounded:
  card: 12px
  button: 8px
  pill: 999px
spacing:
  section-y: 72px           # 52px ≤640px
  content-max: 760px        # reading column
  rail-width: 180px         # marginalia sidebar, gap 64px
  rail-width-collapsed: 56px  # thin strip: mark, expand toggle, theme switch
  page-max: 1100px
  container-padding: 28px   # 20px ≤900px
motion:
  duration-hover: 150ms
  duration-rail: 280ms      # grid column transition on collapse
  ease-out: "cubic-bezier(0.23, 1, 0.32, 1)"
components:
  rail:
    width: "{spacing.rail-width}"
    position: sticky        # index with marginal line icons (no heading), contacts, compact Letture titles, theme toggle
    collapsible: true       # desktop; collapsed strip keeps mark + toggles
  mobile-bar:
    background: "{colors.light.surface-page}"
    borderBottom: "1px solid {colors.light.border-subtle}"
    position: sticky        # ≤900px, one row: visible nav + theme switch, no name
  favicon:
    source: public/favicon.svg  # LB mark + magenta rule on Carta, apple-touch PNG fallback
  og-image:
    source: public/og.png   # 1200x630, Newsreader, palette; scripts/generate-share-assets.py
  entry-row:
    borderTop: "1px dotted {colors.light.border-subtle}"
    paddingBlock: 24px
    numberColumn: 40px      # mono decimal note number (3.1) in the margin
  signature:
    mark: LB                    # serif 600; rail head desktop / hero ≤900px (one per screen), footer, favicon
    rule: "{colors.light.vivid-once}"  # 28x3px rail/footer, 40x4px hero
    note: "notes, late"         # serif italic beside/under the mark
  portrait:
    source: public/leonardo.jpg  # LinkedIn photo, full 3:4 frame at 480x640; About plate, 216px desktop
  proof-figure:
    source: public/cinema-milano.webp  # real UI screenshot, 960x600, lazy, mono caption
  footer:
    background: "{colors.light.surface-dark}"
    color: "{colors.light.text-on-dark}"
    paddingBlock: 36px  # colophon + contact route, no name/title repeat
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

The site as an annotated book (direction A "Marginalia", chosen
12 Dec 2026, with the linked/unpublished signal grafted from direction
B): a measured reading column, a sticky marginalia rail carrying the
section index, contact routes and compact Letture titles, entries as numbered
notes. Warm paper surface, near-black text, one blue accent. Light is
the base version and the best one; dark is an optional full token remap
behind the toggle, persisted per visitor, never taken from
`prefers-color-scheme`, and absent entirely without JS (the page stays
light and complete). Plain CSS custom properties in oklch, no Tailwind,
fonts self-hosted.

**The Light-First Rule.** Design and review the light theme first; dark is
a faithful remap, not a second page, and no detail exists only in dark.

**The Marginalia Rule.** The margin carries real content only — index,
contacts, Letture titles, note numbers, type labels. Nothing decorative
lives in the rail; if a marginal element has no fact behind it, it goes.

## Colors

Light: Carta page (`surface-page`), Sabbia surface
(`surface-card`, used by the About portrait frame), Carbone reserved for the footer (`surface-dark`). Text
is Nero notte with Bruno scuro secondary. The accent is Blu Mediterraneo
(`accent-primary`) for large or bold elements; small accent text uses the
darker Blu scuro (`accent-text-small`, Carta only); `accent-fill`
(white on it: 5.77:1) survives only in the skip link and selection.

Dark remaps every role: Carbone page, one-step-lighter card surface,
darker footer, Sabbia text, secondary text at 7.11:1 on Carbone. On dark
the accent is Turchese Vivo (5.07:1 on Carbone); every blue-text role
remaps to turquoise because Blu scuro as small text fails on dark.
`accent-fill` is the one accent that does not remap.

**The LB Signature Rule** (supersedes the former Vivid-Once count, same
colour and restraint). The signature is the LB mark in serif 600, a short
magenta rule, and the italic detail "notes, late". It recurs, measured,
with **one signature per screen** (review-cento N-01): on desktop the
sticky rail head carries it as the clickable running head (28×3px rule,
kept when collapsed) and the hero frontispiece copy steps aside; at
≤900px, where the rail is absent, the hero carries it over the name
(40×4px rule) and it is not clickable — the two copies are never
co-visible with divergent affordance. Footer colophon (28×3px on
Carbone) completes the page where the rail is absent (≤900px and
print); on desktop it steps aside, because the sticky rail signature
is still on screen when the footer arrives on tall viewports — one
signature per screen holds at the page foot too (review 2026-12-12 P3); favicon and og image carry it off-page.
Books are demoted to compact Letture marginalia (rail + footer titles,
Leonardo 12 Dec 2026); the former DFW vivid marker is gone with the
section. Print (rail
hidden) restores the hero signature. The darkened magenta `vivid-once` (#B03A78,
4.55:1 on Carta; dark remap desaturated ~20%, 4.64:1 on Carbone) exists
only as that rule: never a background, never text, never a second vivid
colour or a larger magenta shape beside it. The darkened value is a
conscious, closed decision (P3 gamut risk known and accepted); do not
reopen it without a new decision.

`warm-marker` and `text-muted` are defined tokens with no current use in
the components; keep them dormant or remove them deliberately, do not
invent uses. Focus ring is `accent-primary` on light, `accent-on-dark`
on dark surfaces, 2px with 2px offset, visible everywhere.

## Typography

Newsreader (OFL, self-hosted subset woff2: 400 text, 600 headings,
400 true italic) carries the whole page; the system mono stack carries
the marginalia — rail, section headings, entry labels and numbers.
The name is the protagonist (h1, 600, clamp 44–64px); "Psychology, then
product." is the italic lead under it at 28px, then the exact title line
in serif 600 accent. Entry titles are serif 600 at 27px under 13px mono
labels; linked entries carry a ↗ signal in the label to their specific
artifacts. Letture titles in rail/footer link to the Instagram
**profile**, declared "Letture ↗ @leobo96" with aria-labels, because no
post permalink exists (replace with permalinks when supplied). Unpublished notes say "not
published yet" instead of faking a link
(the direction-B graft). Index teasers stay scan-length (≤ ~140
characters, two lines); detail lives on the linked page. Headings
`text-wrap: balance`, prose `text-wrap: pretty`.

**The Two-Voice Rule.** Serif is the book (name, lead, titles, prose);
mono is the annotation (index, labels, numbers). A new element picks
one voice by that test, never a third family. No sans anywhere.

## Layout

Two columns on desktop: 180px sticky rail + 760px reading column, 64px
gap, 1100px page max, grid centred. The rail index carries no heading
("Index" removed 12 Dec 2026 — the links explain themselves; Elsewhere
and Letture labels stay because they name what follows). The rail
carries 16px monochrome line icons beside the nav labels — frontispiece
arch, portrait, ruled note, stacked leaves in currentColor, decorative
with text labels present, never coloured dashboard glyphs; the marginal
numbers stay, lightened by the narrower rail. It is collapsible on desktop (toggle 44px, aria-expanded, persisted like
the theme, expanded by default and without JS): collapsed it is a 56px
strip keeping the LB mark, the expand toggle and the theme switch, and
the reading column recentres with a 280ms grid transition that
prefers-reduced-motion removes. Sections separated by hairlines with
mono marginalia headings; entries are numbered notes (40px number
column, dotted divider, no cards). At ≤900px the rail becomes a one-row
sticky top bar — visible section nav plus theme switch, no name
repeated above the h1, no hamburger, the nav never disappears. The
footer is a colophon (LB signature + contact route + "notes, late. Set
in Newsreader."), never a repeat of name and title. Print: rail and bar
hidden, external URLs spelled out.

**The Marginal Numbering Rule.** Sections are numbered in the margin in
nav order (01 Home, 02 About, 03 Work & notes, 04 Stack), in
**one place per screen** (review-cento N-02): on desktop the sticky rail
index carries the number and the section heading does not repeat it; at
≤900px, where the rail is absent, the heading carries it. Entry numbers
hang off their section as decimals (3.1…3.9) in both layouts.
Nav numbers are 13px, the same measure as the rail labels — no mono
measure below 13px on desktop. Numbers are annotation, never hierarchy —
mono, small, secondary in the rail and accent-coloured in headings, `aria-hidden` where the heading or label
already names the thing.

**The Real-Material Rule.** Two anchors, both real: Leonardo's LinkedIn
portrait in About, left of the path copy in a two-column grid (one column
on mobile), and one Cinema Milano oggi UI screenshot inside its entry as
proof (lazy, hairline, mono caption, no mockup chrome). The hero stays
typographic. The portrait keeps the original full 3:4 frame — resized,
never cropped — with the whole right column (section heading + copy +
links, as one block) centred vertically on the photo frame, caption
excluded from the centring (out of flow on desktop/tablet, in flow on
mobile). About is the one section whose heading sits inside the content
column rather than above it, because the portrait defines the section's
measure; the heading keeps the same marginal mono form and numbering as
every other section, and mobile stacks heading, copy, portrait, links. It is a soft rectangle
(uniform 16px radius; the earlier arch was rejected 2026-12-12) with
hairline border, warmed toward Carta/Sabbia with reduced saturation so
it settles into the page in both themes; mono caption left-aligned under
the frame on desktop, centred with the centred portrait on mobile. No stock, no decorative imagery;
a third image needs a fact behind it.

**The Monochrome Marks Rule.** Third-party tool logos come from the
official sites, are shown at 28px in grayscale (inverted in dark), and
never bring their brand colours into the palette. Each favourite is one external link (↗ signal) — mark and mono name together in a
44px-minimum target — with one dry line; rows with
hairline dividers; two-tool groups in two columns, three-tool groups
in one three-column row so no grid hole opens, one column on mobile.
Favourite rows are compact (11px block padding).
Underneath,
the full CV inventory is compact ledger rows by category with 15px
marks where a clean official one exists, pale low-coverage marks
(Zod, Tailwind, Upstash, D3.js, Bruno, Turborepo, Node.js and peers)
optically normalized to the common grey weight in both themes; patterns and AWS services
stay text-only rather than repeating a generic mark. A marginal index
of preferences first, inventory second — not a badge wall.

**The Ledger Rule.** Indexes are rows with dividers, never card grids.
Proof is listed, not boxed.

## Elevation & Depth

Depth comes from surface steps
(Carta page → Carbone footer; in dark, Carbone page → darker footer) and 1px hairlines at 8% (light) / 14% (dark) alpha.
The About portrait is the one declared exception: a barely perceptible
warm shadow grounds the soft-rectangle plate
without turning it into a card.

**The Flat Rule.** If an element needs to stand out, change its surface or
its type, not its shadow — the About portrait's grounding shadow is the
single named exception, never a precedent for cards or controls.

## Shapes

Radius scale: About portrait soft rectangle (16px uniform), 12px card (token defined, no card component uses it yet),
8px skip link, 999px pill for the toggle track, 2px on the
signature rule, 4px on the focus outline. Inner radius = outer radius −
padding when nesting.

## Components

Marginalia rail (LB signature, numbered scroll-spy index without
heading, contact routes, Letture titles, theme toggle pinned to the bottom,
desktop collapse toggle — a mono Fold/Open label and serif chevron
over a dotted hairline, never a boxed dashboard control, 44px target kept) and its one-row mobile top-bar form are
specified in the frontmatter. Favicon is the LB mark with the magenta rule on Carta
(SVG, apple-touch PNG fallback); og:image is a 1200×630 PNG generated
from the palette and the self-hosted Newsreader subsets
(scripts/generate-share-assets.py), name protagonist, lead under it. Buttons no longer exist in CSS — the
identity card has no call to action; do not add one without a
PRODUCT.md decision. Entry rows, portrait, proof figure, footer and toggle are
specified in the frontmatter. Skip link first in tab order. Touch
targets ≥44px — entry title links and the inline prose link included,
via padding into the surrounding whitespace with compensating negative
margin so the ledger rhythm and the sentence do not move (review
2026-12-12 P2 and residuals). Ledger hover/focus affordance belongs
only to linked entries; unpublished notes stay still, and the title
colour transition is synchronised with the 180ms step. Motion (Leonardo, 12 Dec 2026, Refero/Higgsfield proposals 1-4 in
CSS): ledger micro-interactions on hover/focus (number and ↗ take
the accent, entry title steps 3px, hairline darkens, 180ms; Stack
reduced — name steps 2px, mark wakes); a sober typographic entrance
(hero lines rise in order, magenta signature rule drawn, hairline
rows reveal once on scroll — JS adds the hidden state, so no-JS is
complete); Ken Burns on the About portrait (scale 1→1.03, 12s
alternate, origin at the face, full frame at rest). The marginalia
carries one live datum — Milan time, mono, rail and footer, quiet
`--:--` fallback without JS — and true counts (Letture [03],
favourites [12], computed from content, never typed). Everything
stops under `prefers-reduced-motion` and in print.

## Do's and Don'ts

- Do keep light as the reviewed base; check dark as a remap of the same
  page, accents desaturated, turquoise carrying every accent role.
- Do keep the magenta to the LB signature rule (rail desktop / hero
  ≤900px, footer, favicon) and nowhere else; never show the
  hero and rail signatures in the same screen.
- Do keep the reading column at 760px and let whitespace do the grouping.
- Don't add shadows (except the About portrait's declared grounding
  shadow), cards, gradients, icon tiles or a second vivid.
- Don't use Turchese Vivo as text on light, or Blu scuro as small text
  on dark.
- Don't introduce Tailwind, webfont CDNs, a sans, or a third type family.
- Don't put decorative content in the rail, and don't let the lead outrank the name.
- Don't let dark become the default — not from `prefers-color-scheme`,
  not from a stored choice on a first visit.
