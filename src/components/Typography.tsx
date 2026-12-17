/* ------------------------------------------------------------------ */
/*  Typography roles. Each role maps to utilities built on the         */
/*  `--text-<role>` tokens in src/styles/type.css.                     */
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

/* Roles that sit inside a link (entryTitle, stackName, bookTitle, navItem,
   elsewhereLink, inlineLink) set no colour: the link state owns it. */
const ROLE_CLASS: Record<Role, string> = {
  name: "font-serif text-name text-text-primary",
  jobTitle: "font-serif text-jobTitle text-text-primary",
  heroLine:
    "font-serif text-heroLine text-text-secondary max-phone:text-heroLine-phone",
  sectionHeading:
    "font-serif text-sectionHeading text-text-primary max-phone:text-sectionHeading-phone",
  body: "font-serif text-body text-text-primary",
  intro: "font-serif text-intro text-text-secondary",
  teaser: "font-serif text-teaser text-text-secondary",
  inlineLink: "[font:inherit]",
  entryTitle: "font-serif text-entryTitle",
  entryTitleCompact: "font-serif text-entryTitleCompact",
  noteTitle: "font-serif text-noteTitle italic text-text-secondary",
  groupLabel: "font-mono text-groupLabel uppercase text-text-secondary",
  metaLabel: "font-mono text-metaLabel uppercase text-text-secondary",
  stackName: "font-mono text-stackName max-phone:text-stackName-phone",
  caption:
    "font-serif text-caption text-text-secondary max-phone:text-caption-phone",
  inventoryTitle: "font-serif text-inventoryTitle italic text-text-primary",
  inventoryTool: "font-mono text-inventoryTool text-text-secondary",
  bookTitle: "font-serif text-bookTitle",
  bookMeta: "font-mono text-bookMeta text-text-secondary",
  navItem:
    "font-mono font-normal text-[length:inherit] leading-[inherit] tracking-[inherit]",
  elsewhereLink:
    "font-mono font-normal text-[length:inherit] leading-[inherit] tracking-[inherit]",
  // accent-text-small, not accent-primary: 13px bold is small text
  // (3.45:1 in light fails AA; accent-text-small is 4.65:1 on Carta
  // and remaps to the same turquoise in dark).
  railHeading: "font-mono text-railHeading uppercase text-accent-text-small",
  controlLabel: "font-mono text-controlLabel text-text-secondary",
  clockLabel: "font-mono text-clockLabel text-text-secondary",
  clockTime: "font-mono text-clockTime text-text-primary",
  signatureMark: "font-serif text-signatureMark text-text-secondary",
  signatureNote: "font-serif text-signatureNote italic text-text-secondary",
  railMark: "font-serif text-railMark text-text-primary",
  railNote: "font-serif text-railNote italic text-text-secondary",
  colophon: "font-serif text-colophon italic text-text-secondary",
};

export type TypographyProps = {
  preset: Role;
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "span" | "a" | "button";
  id?: string;
  href?: string;
  "aria-hidden"?: boolean | "true" | "false";
  children: React.ReactNode;
};

export function Typography({
  preset,
  as: asProp,
  id,
  href,
  "aria-hidden": ariaHidden,
  children,
}: TypographyProps) {
  const Tag = (asProp ?? "p") as React.ElementType;
  return (
    <Tag
      id={id}
      href={href}
      aria-hidden={ariaHidden}
      className={ROLE_CLASS[preset]}
    >
      {children}
    </Tag>
  );
}
