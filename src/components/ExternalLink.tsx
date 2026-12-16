import type { AnchorHTMLAttributes } from "react";

/** External links open in a new tab (Leonardo, 15 Dec 2026). The text
 *  inside carries its own Typography role; the link only sets behaviour. */
export function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}
