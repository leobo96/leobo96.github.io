/* ------------------------------------------------------------------ */
/*  Typography roles. Each role maps to utilities built on the         */
/*  `--text-<role>` tokens in src/styles/type.css.                     */
/*  Call sites pass a role and (optionally) the tag; they never pass   */
/*  size, weight or colour. A new look is a new role, not an override. */
/* ------------------------------------------------------------------ */

import type { ElementType } from "react";
import {
  type BoxProps,
  cx,
  type LayoutProps,
  resolveLayout,
} from "./layout/index";
import { resolveLook } from "./looks";

export const ROLES = [
  "name",
  "jobTitle",
  "jobTitleSegment",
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
  "flow",
  "secondaryFlow",
  "sectionHeadingBlock",
  "signatureNoteBlock",
  "jobTitleBlock",
  "heroLineBlock",
  "bookTitleBlock",
  "bookMetaBlock",
  "extIcon",
  "extIconEntry",
  "accentMark",
  "linkPlain",
  "figureCaption",
  "metaBlock",
  "teaserBlock",
  "figureLinkBlock",
  "entryTitleBlock",
  "entryTitleLinkedBlock",
  "entryTitleCompactBlock",
  "entryTitleCompactLinkedBlock",
  "entryLink",
  "clockRail",
  "clockFooter",
  "stackGroupBlock",
  "linkBlock",
  "stackNameLinkBlock",
  "stackNameStaticBlock",
  "stackLineBlock",
  "inventoryTitleBlock",
  "inventoryToggleBlock",
  "inventoryLabelBlock",
  "inventoryItemBlock",
  "toggle",
  "toggleLabelRail",
  "toggleLabelBar",
  "railText",
  "railMarkLink",
  "railToggle",
  "railChevron",
  "railNavLink",
  "railNavLinkCurrent",
  "railElsewhereLink",
  "railCue",
  "barNavText",
  "barLink",
  "barLinkCurrent",
  "skipLink",
  "footerText",
  "footerSignatureMark",
  "footerSignatureNote",
  "footerNav",
  "footerLink",
  "footerColophon",
] as const;

export type Role = (typeof ROLES)[number];

/* Roles that sit inside a link (entryTitle, stackName, bookTitle, navItem,
   elsewhereLink, inlineLink) set no colour: the link state owns it. */
/* The stack-name link and its static twin share one set of type classes. */
const STACK_NAME_TEXT =
  "font-mono underline-offset-link text-14 tracking-40 text-text-primary max-phone:text-13 max-phone:tracking-10";

/* Nav label underline: the 2px current rule sits on the label only, never across
   the hit padding; the hover rule is the 1px one. */
const LABEL_CURRENT =
  "text-text-primary child-span:underline child-span:decoration-accent-primary child-span:underline-thickness-current child-span:underline-offset-current";
const LABEL_HOVER =
  "text-text-secondary hover:text-accent-text-small hover:child-span:underline hover:child-span:decoration-accent-primary hover:child-span:underline-thickness-hairline hover:child-span:underline-offset-link";
const RAIL_LINK_TEXT =
  "rail-640:whitespace-nowrap rail-compact:whitespace-nowrap";

const ROLE_CLASS: Record<Role, string> = {
  name: "font-serif text-name text-text-primary",
  jobTitle: "font-serif text-jobTitle text-text-primary",
  jobTitleSegment: "whitespace-nowrap",
  heroLine:
    "font-serif text-heroLine text-text-secondary max-phone:text-heroLine-phone",
  sectionHeading:
    "font-serif text-sectionHeading text-text-primary max-phone:text-sectionHeading-phone",
  body: "font-serif text-body text-text-primary",
  intro: "font-serif text-intro text-text-secondary",
  teaser: "font-serif text-teaser text-text-secondary",
  inlineLink: "font-inherit",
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
    "font-mono font-normal text-size-inherit leading-inherit tracking-inherit",
  elsewhereLink:
    "font-mono font-normal text-size-inherit leading-inherit tracking-inherit",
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
  // Block roles: the type context of a wrapper whose child carries the role proper.
  // They keep the wrapper's own line box (strut), so a wrapper never takes the
  // role's size by accident.
  flow: "",
  secondaryFlow: "text-text-secondary",
  sectionHeadingBlock: "font-serif text-sectionHeading text-text-primary",
  signatureNoteBlock:
    "font-serif text-16 leading-130 text-text-secondary italic",
  jobTitleBlock: "text-jobTitle text-text-primary",
  heroLineBlock:
    "leading-155 text-balance text-text-secondary max-phone:text-19 max-phone:tracking-neg-5",
  bookTitleBlock: "leading-130",
  bookMetaBlock:
    "text-right whitespace-nowrap text-text-secondary max-phone:text-left max-phone:whitespace-normal",
  // The external-link arrow (display inline-block comes from the ExtIcon layout props).
  extIcon:
    "align-icon font-mono text-15 leading-none tracking-0 icon-lead no-underline",
  extIconEntry:
    "align-icon font-mono text-15 leading-none tracking-0 icon-lead no-underline group-hover/entry:text-accent-text-small group-focus-within/entry:text-accent-text-small",
  accentMark: "text-vivid-once",
  linkPlain: "no-underline",
  figureCaption: "font-mono text-13 leading-145 text-text-secondary",
  metaBlock: "font-mono text-13 tracking-30 text-text-secondary uppercase",
  teaserBlock: "text-17 leading-155 text-text-secondary",
  figureLinkBlock: "font-mono text-13 leading-150",
  entryTitleBlock: "font-serif leading-125 text-24 font-normal",
  entryTitleLinkedBlock: "font-serif leading-125 text-24 font-semibold",
  entryTitleCompactBlock:
    "font-serif leading-125 text-20 font-normal text-text-secondary italic",
  entryTitleCompactLinkedBlock:
    "font-serif leading-125 text-20 font-semibold text-text-primary",
  entryLink:
    "text-text-primary decoration-accent-primary underline-thickness-hairline hover:text-accent-text-small group-focus-within/entry:text-accent-text-small",
  stackGroupBlock:
    "font-mono text-13 font-normal tracking-120 text-text-secondary uppercase",
  linkBlock: "text-inherit no-underline",
  stackNameStaticBlock: `${STACK_NAME_TEXT} no-underline`,
  stackNameLinkBlock: `${STACK_NAME_TEXT} underline decoration-accent-primary underline-thickness-hairline hover:text-accent-text-small group-hover/stack:text-accent-text-small max-phone:whitespace-nowrap tiny:whitespace-normal`,
  stackLineBlock: "leading-140 text-pretty text-text-secondary",
  inventoryTitleBlock: "text-text-secondary group-hover/sum:text-text-primary",
  inventoryToggleBlock:
    "font-mono text-13 tracking-80 whitespace-nowrap text-accent-text-small uppercase",
  inventoryLabelBlock: "whitespace-nowrap text-text-secondary",
  inventoryItemBlock:
    "font-mono text-13 leading-135 whitespace-nowrap text-text-primary",
  toggle: "font-mono text-13 tracking-40 text-text-primary",
  toggleLabelRail: "text-left rail-short:leading-none",
  toggleLabelBar: "text-left narrow:whitespace-nowrap",
  railText: "font-mono text-14 leading-150 rail-compact:text-13",
  railMarkLink:
    "font-serif text-28 leading-110 font-semibold text-text-primary no-underline rail-collapsed:text-24 rail-collapsed:whitespace-nowrap rail-479:text-24",
  railToggle:
    "font-mono text-13 leading-none tracking-20 whitespace-nowrap text-text-secondary hover:text-accent-text-small",
  railChevron: "font-serif text-20 leading-70 italic",
  railNavLink: `no-underline ${RAIL_LINK_TEXT} ${LABEL_HOVER}`,
  railNavLinkCurrent: `no-underline ${RAIL_LINK_TEXT} ${LABEL_CURRENT}`,
  railElsewhereLink: `${RAIL_LINK_TEXT} underline decoration-accent-primary underline-thickness-hairline underline-offset-link text-text-secondary hover:text-accent-text-small`,
  railCue:
    "font-mono text-13 leading-none tracking-140 whitespace-nowrap text-text-secondary uppercase hover:text-accent-text-small",
  barNavText:
    "font-mono text-13 whitespace-nowrap narrow:tracking-neg-50 tiny:text-12 tiny:tracking-neg-110",
  barLink: "no-underline text-text-secondary",
  barLinkCurrent: `no-underline ${LABEL_CURRENT}`,
  // Visually hidden until focus; the focus state is the skip link's own look.
  skipLink:
    "whitespace-nowrap focus:font-mono focus:text-13 focus:leading-120 focus:tracking-80 focus:text-text-primary focus:uppercase focus:underline focus:decoration-accent-primary focus:underline-thickness-hairline focus:underline-offset-link",
  footerText:
    "text-left text-text-secondary max-rail:text-text-on-dark print:text-text-secondary",
  footerSignatureMark:
    "font-serif text-24 leading-110 font-semibold text-text-on-dark print:text-text-primary",
  footerSignatureNote:
    "font-serif text-16 leading-130 text-text-on-dark-muted italic print:text-text-secondary",
  footerNav: "font-mono text-14 max-phone:text-13",
  footerLink:
    "text-accent-on-dark decoration-accent-on-dark hover:text-text-on-dark max-phone:whitespace-nowrap",
  footerColophon:
    "text-17 text-left text-text-secondary italic max-rail:text-text-on-dark rail:dark:text-text-footer-note print:text-text-secondary",
  clockRail:
    "font-mono text-13 text-text-secondary rail-collapsed:leading-135 rail-short:leading-none rail-short:whitespace-nowrap rail-short:rail-collapsed:leading-135",
  clockFooter:
    "font-mono text-13 text-text-on-dark not-italic first-span:text-text-on-dark-soft! last-span:text-text-on-dark!",
};

export type TypographyProps<T extends ElementType> = BoxProps<T> & {
  preset: Role;
};

/**
 * Every textual element renders here: the role carries font, size, leading,
 * tracking, case, decoration and text colour. Layout comes in as the Box
 * layout props, `look` names a look (border, transition, states).
 */
export function Typography<T extends ElementType = "p">({
  preset,
  as,
  look,
  ...props
}: TypographyProps<T>) {
  const Tag: ElementType = as ?? "p";
  const { layout, rest } = resolveLayout(props as LayoutProps);
  return (
    <Tag
      {...rest}
      className={cx(layout, ROLE_CLASS[preset], resolveLook(look))}
    />
  );
}
