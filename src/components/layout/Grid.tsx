import type { ElementType } from "react";
import { Box, type BoxProps } from "./Box";
import { type LayoutProps, withBaseDisplay } from "./resolveLayout";

/** A grid: `columns`, `areas` and `gap` take breakpoints; `display` adds breakpoint overrides. */
export function Grid<T extends ElementType = "div">({
  display,
  ...props
}: BoxProps<T> & Pick<LayoutProps, "display">) {
  return (
    <Box
      {...(props as BoxProps<ElementType>)}
      display={withBaseDisplay("grid", display)}
    />
  );
}
