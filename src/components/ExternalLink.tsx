import type { AnchorHTMLAttributes, ReactNode } from "react";

export type ExternalLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> & {
  children: ReactNode;
};

/**
 * External link: opens in a new tab with safety attributes applied.
 */
export function ExternalLink({ children, ...props }: ExternalLinkProps) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
