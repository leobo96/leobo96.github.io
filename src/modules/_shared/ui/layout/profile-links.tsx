import type { ProfileLink } from "@leobo96/design-system/src/components/ProfileLinks";
import { Glyph } from "#/modules/_shared/ui/icons/Glyph";
import { PROFILE_LINKS } from "./model";

/** The three places to find him, each with the icon a collapsed rail keeps. */
export const profileLinks: ProfileLink[] = PROFILE_LINKS.map((link) => ({
  label: link.label,
  href: link.href,
  icon: <Glyph name={link.glyph} small />,
}));

/** The shell has one list for rail, menu and footer: the handle does not fit a
 * 180px rail, so it goes by name there. */
export const shellLinks: ProfileLink[] = profileLinks.map((link) => ({
  ...link,
  label: link.label.replace(" @leobo96", ""),
}));
