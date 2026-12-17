import type { ComponentProps } from "react";
import { Box } from "./layout/index";

/** The magenta rule under the LB mark. It draws in once. Layout props place it. */
export function SignatureRule(props: Omit<ComponentProps<typeof Box>, "as">) {
  return (
    <Box
      as="span"
      display="block"
      h={3}
      w={28}
      flex="none"
      className="origin-left animate-rule-draw rounded-2 bg-vivid-once motion-reduce:animate-none print:animate-none"
      {...props}
    />
  );
}
