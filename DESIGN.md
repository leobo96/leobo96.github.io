---
name: Leonardo Bonaventura — personal site
description: >-
  Light-first identity card as an annotated book (Marginalia, decided
  12 Dec 2026). Carta page, Nero notte text, Blu Mediterraneo accent; dark
  is a full token remap (Carbone page, Sabbia text, Turchese Vivo accent)
  behind a toggle, never the default. The one vivid is the darkened magenta
  signature rule (LB mark + rule + "notes, late").
---

# DESIGN.md — Leonardo Bonaventura, personal site

Questo documento contiene le **decisioni di design** del sito: superfici,
gerarchia visiva, tipografia, colori, layout, componenti e regole buie.
L'implementazione vive in `src/styles/` (`tokens.css` per i token, `fonts.css` per i font self-hostati) e in `src/components/`. Questo file registra i token e le scelte; documenta l'implementazione, non la duplica punto per punto.

PRODUCT.md è l'input: chi è il sito, a chi parla, cosa deve comunicare in
30 secondi, le sei superfici in ordine editoriale, i vincoli e gli
anti-goal. DESIGN.md traduce quelle decisioni in scelte visive.

## Come si legge questo file vs PRODUCT.md

| PRODUCT.md | DESIGN.md |
|---|---|
| Scopo, pubblico, ledger delle prove, vincoli, anti-goal | Come quelle scelte si traducono in interfaccia |
| Cosa deve dire ogni superficie (compito e modalità) | Come ogni superficie è composta e stilizzata |
| Vincoli editoriali (nessun numero come prova, no emoji, inglese asciutto) | Regole di composizione, tono visivo, contrasti, accessibilità |

## 1. Superfici e ordine editoriale

Una pagina, sei superfici in quest'ordine editoriale:

| # | Surface | Compito | Modalità |
|---|---|---|---|
| 01 | Home (nome, titolo, due righe) | Dire chi è, immediatamente | Esperienza |
| 02 | About | Percorso in poche righe: product engineering + background psicologia, interessi personali | Lettura |
| 03 | Projects | Progetti prodotto (Cinema Milano oggi) e progetti AI (leo-agent-plugins) | Lettura |
| 04 | Notes | Note inedite in corso (Lambda→Hono, customer support, AI method, Track decisions) | Lettura |
| 05 | Stack | Strumenti preferiti per area; inventario completo sotto | Lettura |
| 06 | Letture | Libri per area: Narrativa, Saggistica & Psicologia, Tech & Architettura | Lettura |
| — | Footer | Colophon + rotta di contatto (LinkedIn, GitHub, Instagram @leobo96) | — |

Modalità "Esperienza" = l'hero è tipografico (firma LB, nome, riga titolo, due righe lead), nessuna immagine. Modalità "Lettura" = testo serif, misura di lettura 760px, sezione numerata con heading mono maiuscolo.

Nessuna superficie Persuade (nulla da convertire), nessuna Operate (nessun task da completare). Il contatto è una rotta, non una call to action: LinkedIn, GitHub, Instagram @leobo96, linkati da About e dal footer. Nessun'email pubblica, nessun telefono, nessun link al CV pubblico.

## 2. Tono visivo (da PRODUCT.md)

La voce del sito è inglese, asciutta, proof-led, breve. Una frase si guadagna il posto o scompare. Questo si traduce in interfaccia così:

- Nessun hype, nessun emoji, nessun hashtag.
- Nessuna sezione "beliefs", nessuna timeline: "AI method" è una nota, non una sezione.
- Nessun numero come prova: niente impatto, percentuali, conteggi — salvo l'orario di Milano (unico dato live) e i conteggi calcolati veri (Letture, preferiti).
- Le entry collegano artefatti reali (repo pubbliche, skill del repo); l'indice non promette note inesistenti.
- Link esterni con icona esterna (↗).
- Letture è una sezione (06), non una sidebar né un blocco footer: solo titoli/autori/note divisi per area, nessun link esterno.
- Le skill entries restano piatte nell'indice, mai raggruppate sotto leo-agent-plugins.

## 3. Colori

Light è la base. Tutto in `oklch`, proprietà CSS custom in `src/styles/tokens.css`.
Dark è un **full token remap**, mai default.

### Light

| Token | Valore | Nome | Ruolo |
|---|---|---|---|
| `--color-surface-page` | `oklch(0.927 0.018 81.3)` | Carta (#EDE6DA) | Sfondo pagina |
| `--color-surface-card` | `oklch(0.854 0.017 79.3)` | Sabbia pallida (#D5CEC3) | Superficie carte (definito, nessun componente lo applica ancora) |
| `--color-surface-dark` | `oklch(0.287 0.011 319.5)` | Carbone (#2D292E) | Footer |
| `--color-text-primary` | `oklch(0.174 0.013 300.3)` | Nero notte (#110F15) | Testo principale |
| `--color-text-secondary` | `oklch(0.404 0.02 52.1)` | Bruno scuro (#52463F) | Etichette, testo secondario |
| `--color-text-on-dark` | `oklch(0.854 0.017 79.3)` | Sabbia pallida | Testo su superfici scure |
| `--color-text-muted` | `oklch(0.27 0.01 78.3)` | Grigio pietra scuro (#45403F) | ~3.05:1 su Carta, solo testi ≥18px |
| `--color-accent-primary` | `oklch(0.578 0.125 246.6)` | Blu Mediterraneo (#2F7FBF) | Accento per elementi grandi o grassi; focus ring luce |
| `--color-accent-on-dark` | `oklch(0.675 0.102 208.5)` | Turchese Vivo (#35A8B8) | Accento su superfici scure; focus ring dark |
| `--color-vivid-once` | `oklch(0.536 0.165 351.7)` | Magenta scuro (#B03A78) | Solo regola firma LB |
| `--color-accent-fill` | `oklch(0.507 0.106 245.7)` | Blu scuro (#276A9E) | Riga titolo hero, heading di categoria; solo Carta |
| `--color-accent-fill-hover` | `color-mix(in oklch, #276a9e 88%, black)` | #1F5A87 | Definito, nessun componente lo applica ancora |
| `--color-accent-text-small` | `oklch(0.507 0.106 245.7)` | Blu scuro | Testo accento piccolo, solo Carta; definito, non applicato |
| `--color-border-subtle` | `oklch(0.174 0.013 300.3 / 0.20)` | — | Hairline divider |
| `--color-border-on-dark` | `oklch(0.854 0.017 79.3 / 0.30)` | — | Hairline divider su superfici scure |
| `--color-toggle-track` | `oklch(0.554 0.018 67.4)` | #7A7168 | Track del toggle tema |
| `--color-toggle-knob` | `#ffffff` | — | Knob del toggle tema |
| `--color-warm-marker` | `oklch(0.634 0.089 50.1)` | #B67A58 Marrone-arancio | Definito, nessun componente lo applica ancora |

### Dark

Remap fedele di ogni ruolo: Carbone pagina, footer più scuro (`surface-dark`), testo Sabbia. Accento Turchese Vivo (5.07:1 su Carbone); ogni ruolo di testo blu remappa a turchese perché Blu scuro come testo piccolo fallisce sul dark. `accent-fill` è l'unico accento che non remappa. Valori in `src/styles/tokens.css` nel blocco `[data-theme="dark"]`.

### Regole del buio (chiuse)

- Dark non è mai default: non da `prefers-color-scheme`, non da una scelta salvata alla prima visita, assente senza JS (la pagina resta light e completa).
- Attivato solo via toggle che scrive `data-theme="dark"` sul documento e persiste in `localStorage`; `meta[name="color-scheme"]` si aggiorna con il tema.
- Ogni dettaglio deve esistere anche in light: dark non è una seconda pagina, nessun dettaglio esiste solo in dark.

### The LB Signature Rule (decisione chiusa)

La firma è il mark LB in serif 600, una corta regola magenta, e il dettaglio italico "notes, late". `vivid-once` (#B03A78, 4.55:1 su Carta; remap dark desaturato ~20%, 4.64:1 su Carbone) esiste **solo** come quella regola: mai background, mai testo, nessun secondo colore vivido, nessuna forma magenta più grande accanto.

Usi autorizzati della regola firma: rail desktop, hero (≤900px), footer, favicon. Mai mostra
re le firme hero e rail nello stesso screen. Il valore scurato è una decisione consapevole e chiusa
(rischio gamut P3 noto e accettato): non si riapre senza una nuova decisione registrata qui.

### Focus ring

`accent-primary` su light, `accent-on-dark` su superfici dark, 2px con offset 2px, visibile ovunque (`.focus-visible:focus-visible`).

### Do's e Don'ts

- Do tenere light come base recensita; verificare dark come remap della stessa pagina, accenti desaturati, turchese che porta ogni ruolo di accento.
- Do tenere il magenta alla sola regola firma LB; mai firmare hero e rail nello stesso screen.
- Don't usare Turchese Vivo come testo su light, né Blu scuro come testo piccolo su dark.
- Stile implementato con classi utility Tailwind CSS in ogni componente; i token di design (colori, tipografia, radii, spacing, motion) vivono come proprietà CSS custom in `src/styles/tokens.css`. Nessun file CSS di componenti separato (`components.css` rimosso).

## 4. Tipografia

Una sola famiglia serif (self-hostata) + mono di sistema. Nessuna terza famiglia, nessun CDN font.

- Serif: `"Newsreader"`, Georgia, `"Times New Roman"`, serif — font self-hostato in `src/styles/fonts.css`. Corpo, titoli, entry title, hero.
- Mono: `ui-monospace`, `"SF Mono"`, Menlo, Consolas, monospace — numeri di sezione, etichette, nav, rail.

| Elemento | Dimensione | Peso | Line-height | Altre |
|---|---|---|---|---|
| Nome hero | `clamp(44px, 6vw, 64px)` | 600 | 1.05 | letter-spacing -0.015em, Nero notte |
| Riga titolo | 21px | 600 | 1.4 | Blu scuro (accent-fill), solo luce |
| Lead (2 righe) | `clamp(24px, 4vw, 28px)` | corsivo | 1.3 | Bruno scuro |
| Titolo sezione | 14px | mono | — | letter-spacing 0.14em, uppercase, Bruno scuro; numero in Blu Mediterraneo |
| Titolo entry | `clamp(24px, 4vw, 27px)` | 600 | 1.25 | Nero notte, serif |
| Corpo | `clamp(18px, 4vw, 19px)` | — | 1.65 | `text-wrap: pretty`, Nero notte, serif |
| Etichette | 13px | mono | — | letter-spacing 0.12em, uppercase, Bruno scuro |
| Rail | 14px | mono | 1.5 | Bruno scuro |

Minimo tipografico: 13px desktop, 12px mobile; mai sotto. `text-muted` solo testi ≥18px; etichette piccole usano `text-secondary`.

## 5. Layout

**Desktop (>900px)**

- `.page`: grid a due colonne — contenuto 1fr + rail 180px a destra, gap 64px, `max-width 1100px`, padding verticale `clamp(52px, 8vw, 72px)` e orizzontale `clamp(20px, 4vw, 28px)`.
- Rail: `sticky` in alto, altezza fill-available; stato collapsed a 56px (solo mark + chevron, corpo nascosto, ora nascosta).
- `main`: `max-width 760px` (misura di lettura).
- Sezioni distanziate da `--space-section-y`; heading di sezione mono 14px maiuscolo con numero colorato.

**Mobile (≤900px)**

- Rail nascosto; mobile bar sticky con nav e toggle tema.
- `main`: `max-width none`.
- About a una colonna; entry a colonna; stack grid a 2 colonne.

**Footer**

- `surface-dark`, sotto main, padding container; firma LB (solo mark + regola), rotte esterne con icona ↗, colophon italico "notes, late. Set in Newsreader."

## 6. Componenti

**Skip link** — sempre presente, raggiungibile da tastiera, `.focus-visible` con anello accent.

**Rail** — mark LB + regola magenta + "notes, late"; nav numerata (01–06) con icone SVG; blocco "Elsewhere" con i link social; toggle tema; orario di Milano (`Milan --:--`, unico dato live). Stato collapsed: solo mark, chevron, nasconde corpo e ora.

**Hero** (Home, 01) — firma LB, `h1` nome, riga titolo in accent-fill (solo luce), due righe lead corsive. Tipografico: nessuna immagine, nessun ritratto.

**About** (02) — testo in due metà (percorso professione / vita personale), ritratto reale di Leonardo affiancato al copy (ancora materiale reale, deciso 12 Dec 2026), rotte esterne con icona ↗.

**Projects** (03) — due gruppi, "Product Projects" (Cinema Milano oggi con screenshot e figcaption "Today, by film") e "AI Projects" (leo-agent-plugins con link alla wiki). Entry numerate, bordo punteggiato superiore, etichetta mono, titolo serif, teaser, link inline sottolineato in accent-primary.

**Notes** (04) — entry non pubblicate segnate "— not published yet"; nessun link al corpo finché non esiste (nessun placeholder inventato).

**Stack** (05) — carte bordate raggruppate per area (Build & Core, Architecture & DevEx, Testing & Tools, Observability & Product): marchio (immagine), nome serif 600, riga descrittiva secondaria; hover cambia il bordo in accent-primary. Nota architetturale con barra a sinistra accent-primary. Sotto, "The rest of the inventory": categorie mono e tag di strumenti.

**Letture** (06) — aree bordate per area; titolo area mono in accent-fill; item serif con titolo 600, autore in corsivo secondario; note placeholder "Segnaposto: aggiungi la tua riga." dove manca la sua riga. Nessun link esterno.

## 7. Marginalia viventi

Un unico dato live: l'orario di Milano, in rail e in footer. Conteggi veri e calcolati (Letture [03], preferiti [12]) solo dove implementati. Nessun altro dato live, nessun contatore come prova.

## 8. Regole buie (anti-goal di PRODUCT.md in forma di design)

- Non è una vetrina: niente griglia di opere, nessuna strip di prove, nessuno slogan, nessuna doppia CTA, nessuna linea di disponibilità.
- Non è un imbuto di assunzione: niente CV download, niente contact form, niente availability, nessun "open to work".
- Nessun numero come prova in alcuna superficie, inclusi i discendenti di questo file.
- Nessuna timeline, nessuna sezione beliefs; "AI method" resta una nota.
- L'hero resta tipografico: nessuna immagine hero.
- Immagini solo come ancoraggi reali: ritratto in About, screenshot di Cinema Milano oggi nel suo entry.
- Skill entries piatte nell'indice, mai raggruppate sotto leo-agent-plugins.

## 9. Accessibilità

- Focus ring visibile ovunque: 2px, offset 2px, `accent-primary` su light / `accent-on-dark` su superfici scure.
- `text-muted` (~3.05:1 su Carta) solo per testi ≥18px; etichette piccole usano `text-secondary`.
- Sezioni con `scroll-margin-top` per le ancore di navigazione.
- Skip to content in testa pagina.

## 10. Implementazione

- Token in `src/styles/tokens.css`; stili di componente in classi utility Tailwind applicati direttamente sui componenti React; font self-hostati in `src/styles/fonts.css`; componenti React in `src/components/`.
- Proprietà CSS custom in `oklch`, niente Tailwind, nessun webfont CDN, una sola famiglia serif più mono di sistema.
- Tema gestito con `data-theme` + toggle (luce di default, dark mai derivato da `prefers-color-scheme`).
