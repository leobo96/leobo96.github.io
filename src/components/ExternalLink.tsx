import type { AnchorHTMLAttributes } from "react";
import { Typography } from "./Typography";

export function ExternalLink({
  children,
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      {...props}
      rel="noopener noreferrer"
      target="_blank"
      className={[className].filter(Boolean).join(" ")}
    >
      {children}
      <Typography
        preset="tiny"
        colorScheme="secondary"
        as="span"
        aria-hidden="true"
      >
        ↗
      </Typography>
    </a>
  );
}
