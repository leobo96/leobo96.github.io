import type { AnchorHTMLAttributes } from "react";
import { Typography } from "./Typography";

/** External links open in a new tab (Leonardo, 15 Dec 2026). */
export function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      <Typography size="navLink" colorScheme="secondary" as="span">
        {props.children}
      </Typography>
    </a>
  );
}
