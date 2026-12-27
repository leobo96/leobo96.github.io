import type { ProfileLink } from "@leobo96/design-system/src/components/ProfileLinks";
import { Glyph } from "#/modules/_shared/ui/icons/Glyph";
import { PROFILE_LINKS } from "./model";

/** The three places to find him, each with the icon a collapsed rail keeps. */
export const profileLinks: ProfileLink[] = PROFILE_LINKS.map((link) => ({
  label: link.label,
  // The handle does not fit the 180px rail: it goes by name there.
  short: link.label.replace(" @leobo96", ""),
  href: link.href,
  icon: <Glyph name={link.glyph} small />,
}));
