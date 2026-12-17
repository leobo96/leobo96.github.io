import { Typography } from "./Typography";

/** The external-link arrow: one mono glyph, an inline-block margin so no underline runs before it. */
export function ExtIcon({ entry = false }: { entry?: boolean }) {
  return (
    <Typography
      as="span"
      preset={entry ? "extIconEntry" : "extIcon"}
      display="inline-block"
      aria-hidden="true"
    >
      ↗
    </Typography>
  );
}
