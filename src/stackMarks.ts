/* Per-brand tone for the monochrome marks (DESIGN.md, The Monochrome Marks Rule):
   optical size in px, opacity and brightness in light, invert/opacity/brightness in
   dark. Normalised per brand and screenshot-checked in both themes (review-90).
   Keyed by the logo file name; passed to the <img> as CSS custom properties. */
export type MarkTone = {
  w: number;
  h: number;
  opacity: number;
  bright: number;
  opacityDark: number;
  invert: number;
  brightDark: number;
};

export const STACK_MARKS: Record<string, MarkTone> = {
  typescript: {
    w: 26,
    h: 26,
    opacity: 0.62,
    bright: 0.9,
    opacityDark: 0.64,
    invert: 0.88,
    brightDark: 1.02,
  },
  react: {
    w: 28,
    h: 28,
    opacity: 0.7,
    bright: 0.82,
    opacityDark: 0.7,
    invert: 0.82,
    brightDark: 1,
  },
  tanstack: {
    w: 26,
    h: 26,
    opacity: 0.62,
    bright: 0.88,
    opacityDark: 0.62,
    invert: 0.78,
    brightDark: 0.98,
  },
  hono: {
    w: 27,
    h: 27,
    opacity: 0.72,
    bright: 0.88,
    opacityDark: 0.74,
    invert: 0.68,
    brightDark: 1.05,
  },
  sst: {
    w: 29,
    h: 22,
    opacity: 0.78,
    bright: 0.7,
    opacityDark: 0.72,
    invert: 0.18,
    brightDark: 0.85,
  },
  aws: {
    w: 27,
    h: 27,
    opacity: 0.6,
    bright: 1,
    opacityDark: 0.6,
    invert: 0.86,
    brightDark: 1,
  },
  upstash: {
    w: 29,
    h: 29,
    opacity: 0.78,
    bright: 0.5,
    opacityDark: 0.72,
    invert: 0.05,
    brightDark: 0.8,
  },
  vercel: {
    w: 24,
    h: 21,
    opacity: 0.72,
    bright: 0.9,
    opacityDark: 0.72,
    invert: 0.88,
    brightDark: 1,
  },
  vitest: {
    w: 29,
    h: 19,
    opacity: 0.78,
    bright: 0.58,
    opacityDark: 0.78,
    invert: 0.12,
    brightDark: 0.88,
  },
  playwright: {
    w: 29,
    h: 29,
    opacity: 0.78,
    bright: 0.8,
    opacityDark: 0.76,
    invert: 0.72,
    brightDark: 1.05,
  },
  storybook: {
    w: 26,
    h: 26,
    opacity: 0.62,
    bright: 0.95,
    opacityDark: 0.62,
    invert: 0.86,
    brightDark: 1,
  },
  bruno: {
    w: 29,
    h: 29,
    opacity: 0.78,
    bright: 0.68,
    opacityDark: 0.8,
    invert: 0.18,
    brightDark: 1,
  },
  oxc: {
    w: 28,
    h: 28,
    opacity: 0.74,
    bright: 0.9,
    opacityDark: 0.76,
    invert: 0.85,
    brightDark: 1.05,
  },
  turborepo: {
    w: 26,
    h: 26,
    opacity: 0.62,
    bright: 0.8,
    opacityDark: 0.6,
    invert: 0.72,
    brightDark: 0.95,
  },
  sentry: {
    w: 26,
    h: 26,
    opacity: 0.6,
    bright: 1,
    opacityDark: 0.6,
    invert: 0.86,
    brightDark: 1,
  },
  posthog: {
    w: 26,
    h: 26,
    opacity: 0.58,
    bright: 1.05,
    opacityDark: 0.58,
    invert: 0.86,
    brightDark: 0.98,
  },
  intercom: {
    w: 26,
    h: 26,
    opacity: 0.58,
    bright: 1.05,
    opacityDark: 0.58,
    invert: 0.86,
    brightDark: 0.98,
  },
  claude: {
    w: 28,
    h: 28,
    opacity: 0.72,
    bright: 0.85,
    opacityDark: 0.76,
    invert: 0.68,
    brightDark: 1.08,
  },
  github: {
    w: 27,
    h: 27,
    opacity: 0.7,
    bright: 0.9,
    opacityDark: 0.7,
    invert: 0.76,
    brightDark: 0.95,
  },
};

/** Inline custom properties read by the mark utilities in Stack.tsx. */
export function markVars(logo: string): React.CSSProperties {
  const key =
    logo
      .split("/")
      .pop()
      ?.replace(/\.[^.]+$/, "") ?? "";
  const t = STACK_MARKS[key];
  if (!t) return {};
  return {
    "--mark-w": `${t.w}px`,
    "--mark-h": `${t.h}px`,
    "--mark-opacity": t.opacity,
    "--mark-bright": t.bright,
    "--mark-opacity-dark": t.opacityDark,
    "--mark-invert": t.invert,
    "--mark-bright-dark": t.brightDark,
  } as React.CSSProperties;
}
