import type { ElementType } from "react";
import { Box, type BoxProps } from "./Box";
import { type LayoutProps, withBaseDisplay } from "./resolveLayout";

/** A flex column (the default) or row. `direction` and `display` take breakpoints. */
export function Stack<T extends ElementType = "div">({
  direction = "col",
  display,
  ...props
}: BoxProps<T> & Pick<LayoutProps, "direction" | "display">) {
  return (
    <Box
      {...(props as BoxProps<ElementType>)}
      display={withBaseDisplay("flex", display)}
      direction={direction}
    />
  );
}
