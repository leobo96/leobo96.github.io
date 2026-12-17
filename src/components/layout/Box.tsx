import type { ComponentPropsWithRef, ElementType } from "react";
import { cx, type LayoutProps, resolveLayout } from "./resolveLayout";

export type BoxProps<T extends ElementType> = LayoutProps & {
  /** The element to render: a semantic tag (ul, li, header, nav, section, details...). */
  as?: T;
  /** Look only: colour, border, background, shadow, radius, transition, states. */
  className?: string;
} & Omit<ComponentPropsWithRef<T>, keyof LayoutProps | "as" | "className">;

/**
 * Layout primitive. Layout comes in as typed props and renders as layout classes;
 * `className` carries look only. Ref, aria and data attributes pass through.
 */
export function Box<T extends ElementType = "div">({
  as,
  className,
  ...props
}: BoxProps<T>) {
  const Tag: ElementType = as ?? "div";
  const { layout, rest } = resolveLayout(props as LayoutProps);
  return <Tag {...rest} className={cx(layout, className) || undefined} />;
}
