/* ------------------------------------------------------------------ */
/*  Typography roles. Each role is one class, `type-<role>`, defined   */
/*  in src/styles/marginalia.css from the tokens in DESIGN.md.         */
/*  Call sites pass a role and (optionally) the tag; they never pass   */
/*  size, weight or colour. A new look is a new role, not an override. */
/* ------------------------------------------------------------------ */

export const ROLES = [
  "name",
  "jobTitle",
  "heroLine",
  "sectionHeading",
  "body",
  "intro",
  "teaser",
  "inlineLink",
  "entryTitle",
  "entryTitleCompact",
  "noteTitle",
  "groupLabel",
  "metaLabel",
  "stackName",
  "caption",
  "inventoryTitle",
  "inventoryTool",
  "bookTitle",
  "bookMeta",
  "navItem",
  "elsewhereLink",
  "railHeading",
  "controlLabel",
  "clockLabel",
  "clockTime",
  "signatureMark",
  "signatureNote",
  "railMark",
  "railNote",
  "colophon",
] as const;

export type Role = (typeof ROLES)[number];

export type TypographyProps = {
  preset: Role;
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "a" | "button";
  id?: string;
  href?: string;
  /** Layout hook only (max-width, margins). Never type styling. */
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
  children: React.ReactNode;
};

export function Typography({
  preset,
  as: asProp,
  id,
  href,
  className,
  "aria-hidden": ariaHidden,
  children,
}: TypographyProps) {
  const Tag = (asProp ?? "p") as React.ElementType;
  return (
    <Tag
      id={id}
      href={href}
      aria-hidden={ariaHidden}
      className={className ? `type-${preset} ${className}` : `type-${preset}`}
    >
      {children}
    </Tag>
  );
}
