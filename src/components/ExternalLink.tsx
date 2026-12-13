import type { AnchorHTMLAttributes } from "react";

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
      className={["external-link", className].filter(Boolean).join(" ")}
    >
      {children}
      <span className="external-icon" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
