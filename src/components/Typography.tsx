import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Design tokens exposed as Tailwind classes via tokens.css          */
/* ------------------------------------------------------------------ */

/** Color schemes map to the oklch text tokens in `src/styles/tokens.css`. */
export type ColorScheme =
  "primary" | "secondary" | "muted" | "accent" | "accent-fill" | "on-dark";

const COLOR_SCHEME_CLASSES: Record<ColorScheme, string> = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
  accent: "text-accent-primary",
  "accent-fill": "text-accent-fill",
  "on-dark": "text-text-on-dark",
};

/** Typographic sizes mirror the `--text-*` tokens in `src/styles/tokens.css`. */
export type Size =
  | "hero"
  | "title"
  | "lead"
  | "body"
  | "section"
  | "entryTitle"
  | "label"
  | "rail"
  | "mark"
  | "markSm"
  | "entryName"
  | "entryLine"
  | "navLink"
  | "bookTitle"
  | "tiny";

const SIZE_CLASSES: Record<Size, string> = {
  hero: "text-[clamp(44px,6vw,64px)] leading-[1.05] tracking-[-0.015em]",
  title: "text-[21px] leading-[1.4]",
  lead: "text-[clamp(24px,4vw,28px)] leading-[1.3] italic",
  body: "text-[clamp(18px,4vw,19px)] leading-[1.65]",
  section: "text-[14px] tracking-[0.14em] uppercase",
  entryTitle: "text-[clamp(24px,4vw,27px)] leading-[1.25]",
  label: "text-[13px] tracking-[0.12em] uppercase",
  rail: "text-[14px] leading-[1.5]",
  mark: "text-[32px]",
  markSm: "text-[24px]",
  entryName: "text-[17px] leading-[1.3]",
  entryLine: "text-[15px] leading-[1.6]",
  navLink: "text-[17px] leading-[1.4]",
  bookTitle: "text-[16px] leading-[1.5]",
  tiny: "text-[12px]",
};

/** Font weights. */
export type Weight = "bold" | "regular";

const WEIGHT_CLASSES: Record<Weight, string> = {
  bold: "font-serif font-bold",
  regular: "font-serif",
};

/** A preset is a [size, weight, colorScheme] triplet. */
export type Preset = [Size, Weight, ColorScheme];

export const PRESETS: Record<string, Preset> = {
  hero: ["hero", "bold", "primary"],
  title: ["title", "bold", "primary"],
  lead: ["lead", "regular", "secondary"],
  body: ["body", "regular", "primary"],
  section: ["section", "bold", "accent"],
  entryTitle: ["entryTitle", "bold", "primary"],
  label: ["label", "regular", "secondary"],
  rail: ["rail", "regular", "primary"],
} as const;

export type PresetName = keyof typeof PRESETS;

/** Heading level inferred from the size preset (used as the default `as`). */
const SIZE_TO_HEADING: Record<Size, TypographyProps["as"]> = {
  hero: "h1",
  title: "h2",
  lead: "p",
  body: "p",
  section: "h3",
  entryTitle: "h3",
  label: "span",
  rail: "p",
  mark: "span",
  markSm: "span",
  entryName: "span",
  entryLine: "span",
  navLink: "a",
  bookTitle: "span",
  tiny: "span",
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export type TypographyProps = {
  /** Named preset — resolves to a [size, weight, colorScheme] triplet. */
  preset?: PresetName;
  /** Override the preset's size. */
  size?: Size;
  /** Override the preset's weight. */
  weight?: Weight;
  /** Override the preset's color scheme. */
  colorScheme?: ColorScheme;
  /** HTML element to render (defaults to `p`, `h1`–`h6` inferred from size). */
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "a" | "button";
  /** HTML id for anchor links / skip targets. */
  id?: string;
  /** Link target for anchor elements. */
  href?: string;
  className?: string;
  children: ReactNode;
};

export function Typography({
  preset,
  size,
  weight,
  colorScheme,
  as: asProp,
  id,
  href,
  className,
  children,
}: TypographyProps) {
  const [resolvedSize, resolvedWeight, resolvedColor]: [
    Size,
    Weight,
    ColorScheme,
  ] = preset ? PRESETS[preset] : ["body", "regular", "primary"];

  const finalSize = size ?? resolvedSize;
  const finalWeight = weight ?? resolvedWeight;
  const finalColor = colorScheme ?? resolvedColor;

  const Tag = (asProp ??
    SIZE_TO_HEADING[finalSize] ??
    "p") as React.ElementType;

  const classes = [
    SIZE_CLASSES[finalSize],
    WEIGHT_CLASSES[finalWeight],
    COLOR_SCHEME_CLASSES[finalColor],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag id={id} href={href} className={classes}>
      {children}
    </Tag>
  );
}
