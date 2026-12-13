---
name: Leonardo Bonaventura — personal site
description: >-
  Light-first identity card as an annotated book (Marginalia, decided
  12 Dec 2026). Carta page, Nero notte text, Blu Mediterraneo accent; dark
  is a full token remap (Carbone page, Sabbia text, Turchese Vivo accent)
  behind a toggle, never the default. The one vivid is the darkened magenta
  signature rule (LB mark + rule + "notes, late").
colors:
  light:
    surface-page: "oklch(0.927 0.018 81.3)"        # Carta #EDE6DA
    surface-dark: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    text-primary: "oklch(0.174 0.013 300.3)"       # Nero notte #110F15
    text-secondary: "oklch(0.404 0.02 52.1)"       # Bruno scuro #52463F
    text-on-dark: "oklch(0.854 0.017 79.3)"        # Sabbia pallida #D5CEC3
    text-muted: "oklch(0.27 0.01 78.3)"            # Grigio pietra scuro #45403F, ~3.05:1 su Carta — solo testi >= 18px
    accent-primary: "oklch(0.578 0.125 246.6)"     # Blu Mediterraneo #2F7FBF
    accent-on-dark: "oklch(0.675 0.102 208.5)"     # Turchese Vivo #35A8B8
    vivid-once: "oklch(0.536 0.165 351.7)"         # Magenta scuro #B03A78
    accent-fill: "oklch(0.507 0.106 245.7)"        # Blu scuro #276A9E
    accent-fill-hover: "color-mix(in oklch, #276a9e 88%, black)"  # #1F5A87
    accent-text-small: "oklch(0.507 0.106 245.7)"  # Blu scuro, Carta only
    border-subtle: "oklch(0.174 0.013 300.3 / 0.20)"   # hairline divider
    border-on-dark: "oklch(0.854 0.017 79.3 / 0.30)"   # hairline divider
    toggle-track: "oklch(0.554 0.018 67.4)"        # #7A7168
    toggle-knob: "#ffffff"
  dark:
    surface-page: "oklch(0.287 0.011 319.5)"       # Carbone #2D292E
    surface-dark: "oklch(0.22 0.011 319.5)"        # #1D191E, footer darker
    text-primary: "oklch(0.854 0.017 79.3)"        # Sabbia pallida
    text-secondary: "oklch(0.76 0.008 80)"         # #BBB6B1
    text-on-dark: "oklch(0.854 0.017 79.3)"
    text-muted: "oklch(0.76 0.008 80)"             # remap di text-secondary per il dark
    accent-primary: "oklch(0.675 0.102 208.5)"     # Turchese Vivo
    accent-on-dark: "oklch(0.675 0.102 208.5)"     # Turchese Vivo
    accent-text-small: "oklch(0.675 0.102 208.5)"  # blue text remaps to turquoise
    vivid-once: "oklch(0.68 0.131 351)"            # magenta, desaturated ~20%
    accent-fill: "oklch(0.507 0.106 245.7)"        # unchanged from light
    accent-fill-hover: "color-mix(in oklch, #276a9e 88%, black)"
    border-subtle: "oklch(0.854 0.017 79.3 / 0.30)"
    toggle-track: "oklch(0.675 0.01 78.3)"
    toggle-knob: "#ffffff"
---

# DESIGN.md — Leonardo Bonaventura, personal site

Questo documento contiene **solo la palette colori**. Tipografia, layout,
spacing, motion e componenti non sono qui specificati; vivono in
`src/styles.css` che è la source of truth per implementazione. Questo file
registra i token, non li duplica.

## Overview

Light-first: Carta page (`surface-page`), Nero notte testo, Blu Mediterraneo
accento. Dark è un full token remap (Carbone page, Sabbia testo, Turchese
Vivo accent) dietro un toggle, mai default, mai derivato da
`prefers-color-scheme`, assente senza JS (la pagina resta light e completa).
Plain CSS custom properties in oklch, no Tailwind, font self-hosted.

**Light-First Rule.** Si progetta e si rivede il tema light prima; dark è
un remap fedele, nessuna pagina seconda, nessun dettaglio esiste solo in
dark.

## Colors

**Light.** Carta page (`surface-page`), Carbone per il footer
(`surface-dark`). Testo Nero notte con Bruno scuro secondario. Accento
Blu Mediterraneo (`accent-primary`) per elementi grandi o grassi; testo
accento piccolo usa il più scuro Blu scuro (`accent-text-small`, solo
Carta); `accent-fill` (bianco sopra: 5.77:1) sopravvive solo nello skip
link e nella selection.

**Dark.** Ogni ruolo viene remappato: Carbone page, footer più scuro,
testo Sabbia. Accento Turchese Vivo (5.07:1 su Carbone); ogni ruolo testo
blu remappa a turchese perché Blu scuro come testo piccolo fallisce sul
dark. `accent-fill` è l'unico accento che non remappa.

**The LB Signature Rule.** La firma è il mark LB in serif 600, una corta
regola magenta, e il dettaglio italico "notes, late". Il magenta scuro
`vivid-once` (#B03A78, 4.55:1 su Carta; remap dark desaturato ~20%, 4.64:1
su Carbone) esiste solo come quella regola: mai background, mai testo, mai
secondo colore vivido o forma magenta più grande accanto. Il valore scurato
è una decisione consapevole e chiusa (rischio gamut P3 noto e accettato);
non riaprirla senza una nuova decisione.

`text-muted` (~3.05:1 su Carta) è per testi ≥18px solo — mai per etichette
piccole, che usano `text-secondary`.

Focus ring è `accent-primary` su light, `accent-on-dark` su superfici dark,
2px con offset 2px, visibile ovunque.

**Do's and Don'ts**

- Do tenere light come base recensita; verificare dark come remap della
  stessa pagina, accenti desaturati, turchese che porta ogni ruolo di accento.
- Do tenere il magenta alla regola firma LB (rail desktop / hero ≤900px,
  footer, favicon) e da nessun'altra parte; mai mostrare le firme hero e
  rail nello stesso screen.
- Don't usare Turchese Vivo come testo su light, o Blu scuro come testo
  piccolo su dark.
- Don't introdurre Tailwind, webfont CDN, un sans, o una terza famiglia
  tipografica.
- Don't lasciare che dark diventi default — non da `prefers-color-scheme`,
  non da una scelta salvata alla prima visita.