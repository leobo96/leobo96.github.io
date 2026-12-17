import type { ComponentProps } from "react";
import { Box } from "./layout/index";
import { signatureRuleLook } from "./SignatureRule.looks";

/** The magenta rule under the LB mark. It draws in once. Layout props place it. */
export function SignatureRule(props: Omit<ComponentProps<typeof Box>, "as">) {
  return (
    <Box
      as="span"
      display="block"
      h={3}
      w={28}
      flex="none"
      look={signatureRuleLook()}
      {...props}
    />
  );
}
