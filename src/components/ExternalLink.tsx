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
      className={[className].filter(Boolean).join(" ")}
    >
      {children}
      <span className="text-[12px] text-text-secondary" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}
