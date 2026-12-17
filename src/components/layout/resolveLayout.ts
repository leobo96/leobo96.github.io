import { LAYOUT_VARIANTS, layout } from "./layoutRecipe";

type Variants = typeof LAYOUT_VARIANTS;
type VariantKey = keyof Variants & string;

/* A variant key is a prop ("p") or a prop and a condition ("p@max-phone"). */
type PropOf<K extends string> = K extends `${infer P}@${string}` ? P : K;
type ConditionOf<
  K extends string,
  P extends string,
> = K extends `${P}@${infer C}` ? C : never;

type Prop = PropOf<VariantKey>;
type BaseValues<P extends Prop> = P extends VariantKey
  ? keyof Variants[P]
  : never;
type ValuesAt<P extends Prop, C extends string> = `${P}@${C}` extends VariantKey
  ? keyof Variants[`${P}@${C}`]
  : never;

/** A plain value is the base; an object maps conditions (breakpoints, states) to values. */
export type Responsive<P extends Prop> =
  | BaseValues<P>
  | ({
      base?: BaseValues<P>;
    } & {
      [C in ConditionOf<VariantKey, P>]?: ValuesAt<P, C>;
    });

/** Layout as typed props: one per prop of the layout recipe. */
export type LayoutProps = { [P in Prop]?: Responsive<P> };

const LAYOUT_PROPS = new Set<string>(
  (Object.keys(LAYOUT_VARIANTS) as VariantKey[]).map((k) => k.split("@")[0]),
);

/** Layout classes for the layout props in `props`, and everything else untouched. */
export function resolveLayout<P extends LayoutProps>(
  props: P,
): { layout: string; rest: Omit<P, keyof LayoutProps> } {
  const variants: Record<string, string> = {};
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!LAYOUT_PROPS.has(key)) {
      rest[key] = value;
    } else if (typeof value === "object" && value !== null) {
      for (const [condition, v] of Object.entries(value)) {
        variants[condition === "base" ? key : `${key}@${condition}`] =
          String(v);
      }
    } else if (value !== undefined) {
      variants[key] = String(value);
    }
  }
  return {
    layout: layout(variants),
    rest: rest as Omit<P, keyof LayoutProps>,
  };
}

/** A primitive's own display, kept as the base when a caller passes only breakpoints. */
export function withBaseDisplay(
  base: "flex" | "grid",
  display: LayoutProps["display"],
): LayoutProps["display"] {
  if (display === undefined) return base;
  if (typeof display === "object") return { base, ...display };
  return display;
}
