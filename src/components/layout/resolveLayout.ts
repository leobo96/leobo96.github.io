import { type Condition, LAYOUT_TABLES } from "./layoutTables";

type Tables = typeof LAYOUT_TABLES;

/* The values a table accepts for one condition: those that have a class for it. */
type ValuesFor<T, C extends Condition> = {
  [V in keyof T]: C extends keyof T[V] ? V : never;
}[keyof T];

/** A plain value is the base; an object maps conditions (breakpoints, states) to values. */
export type Responsive<T> =
  ValuesFor<T, "base"> | { [C in Condition]?: ValuesFor<T, C> };

/** Layout as typed props: one per entry of LAYOUT_TABLES. */
export type LayoutProps = {
  [P in keyof Tables]?: Responsive<Tables[P]>;
};

const LAYOUT_KEYS = Object.keys(LAYOUT_TABLES) as (keyof Tables)[];

type Entry = Partial<Record<Condition, string>>;

function classesFor(table: Record<string, Entry>, value: unknown): string[] {
  if (typeof value === "object" && value !== null) {
    return Object.entries(value).map(
      ([condition, v]) => table[String(v)][condition as Condition] ?? "",
    );
  }
  return [table[String(value)].base ?? ""];
}

/** Layout classes for the layout props in `props`, and everything else untouched. */
export function resolveLayout<P extends LayoutProps>(
  props: P,
): { layout: string; rest: Omit<P, keyof LayoutProps> } {
  const classes: string[] = [];
  const rest: Record<string, unknown> = { ...props };
  for (const key of LAYOUT_KEYS) {
    if (!(key in rest)) continue;
    const value = rest[key];
    delete rest[key];
    if (value === undefined) continue;
    classes.push(
      ...classesFor(
        LAYOUT_TABLES[key] as unknown as Record<string, Entry>,
        value,
      ),
    );
  }
  return {
    layout: classes.join(" "),
    rest: rest as Omit<P, keyof LayoutProps>,
  };
}

export const cx = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(" ");

/** A primitive's own display, kept as the base when a caller passes only breakpoints. */
export function withBaseDisplay(
  base: "flex" | "grid",
  display: LayoutProps["display"],
): LayoutProps["display"] {
  if (display === undefined) return base;
  if (typeof display === "object") return { base, ...display };
  return display;
}
