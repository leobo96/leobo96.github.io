import type { SVGProps } from "react";

/* ------------------------------------------------------------------ */
/*  Design tokens — from src/styles/tokens.css (oklch custom props)   */
/* ------------------------------------------------------------------ */

export type ColorScheme =
  | "primary"
  | "secondary"
  | "muted"
  | "accent"
  | "accent-fill"
  | "on-dark";

const COLOR_SCHEME_CLASSES: Record<ColorScheme, string> = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
  accent: "text-accent-primary",
  "accent-fill": "text-accent-fill",
  "on-dark": "text-text-on-dark",
};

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

export type Weight = "bold" | "regular";

const WEIGHT_CLASSES: Record<Weight, string> = {
  bold: "font-serif font-bold",
  regular: "font-serif",
};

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

export type TypographyProps = {
  preset?: PresetName;
  size?: Size;
  weight?: Weight;
  colorScheme?: ColorScheme;
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "a" | "button";
  id?: string;
  href?: string;
  children: React.ReactNode;
};

export function Typography({
  preset,
  size,
  weight,
  colorScheme,
  as: asProp,
  id,
  href,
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

  const Tag = (asProp ?? "p") as React.ElementType;

  const classes = [
    SIZE_CLASSES[finalSize],
    WEIGHT_CLASSES[finalWeight],
    COLOR_SCHEME_CLASSES[finalColor],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag id={id} href={href} className={classes}>
      {children}
    </Tag>
  );
}
