import type { ComponentPropsWithRef, ElementType } from "react";
import { type LookProp, resolveLook } from "../looks";
import { cx, type LayoutProps, resolveLayout } from "./resolveLayout";

export type BoxProps<T extends ElementType> = LayoutProps & {
  /** The element to render: a semantic tag (ul, li, header, nav, section, details...). */
  as?: T;
  /** A named look from the closed table in looks.ts. */
  look?: LookProp;
} & Omit<
    ComponentPropsWithRef<T>,
    keyof LayoutProps | "as" | "className" | "look"
  >;

/**
 * Layout primitive. Layout comes in as typed props and renders as layout classes;
 * `look` names the look. No `className`. Ref, aria and data attributes pass through.
 */
export function Box<T extends ElementType = "div">({
  as,
  look,
  ...props
}: BoxProps<T>) {
  const Tag: ElementType = as ?? "div";
  const { layout, rest } = resolveLayout(props as LayoutProps);
  return (
    <Tag {...rest} className={cx(layout, resolveLook(look)) || undefined} />
  );
}
