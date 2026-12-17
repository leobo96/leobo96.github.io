import { cx } from "tailwind-variants/lite";
import { typeRole } from "./Typography";

/** The external-link arrow: one mono glyph in an inline-block box, so no underline runs through it. `entry` is the arrow of an entry, which wakes with the entry's hover. */
export function ExtIcon({ entry = false }: { entry?: boolean }) {
  return (
    <span
      className={cx(
        "inline-block",
        typeRole(entry ? "extIconEntry" : "extIcon"),
      )}
      aria-hidden="true"
    >
      ↗
    </span>
  );
}
