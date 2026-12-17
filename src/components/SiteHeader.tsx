import { useEffect, useRef, useState } from "react";
import type { NavId } from "../content";
import type { Theme } from "../theme";
import { ExternalLink } from "./ExternalLink";
import { ExtIcon } from "./ExtIcon";
import { Box, cx, Grid, type LayoutProps, Stack } from "./layout/index";
import { MilanTime } from "./MilanTime";
import { SignatureRule } from "./SignatureRule";
import { Typography } from "./Typography";

type SiteHeaderProps = {
  activeId: NavId;
  /** True in the ≤1024px top-bar layout: aria-current is applied only
      to the nav that is actually visible, so no orphan current state
      sits in the hidden rail / top bar (round-3 review). In the rail
      layout Letture is deliberately unmarked — it stays outside the
      sidebar by decision, and no rail item claims it. */
  theme: Theme;
  railExpanded: boolean;
  onToggleTheme: () => void;
  onToggleRail: () => void;
  onNavigate: (id: NavId) => void;
  topbar: boolean;
  navItems: readonly { id: NavId; label: string }[];
  aboutLinks: readonly { label: string; href: string }[];
  signature: { mark: string; note: string };
};

/* Layout is typed props, look is className, text is the Typography role. */

/* Theme toggle. Rail: stacks in the 64px collapsed strip, tightens on a short viewport.
   Top bar: a dotted divider from tablet down, the plate becomes a small square on phones. */
const TOGGLE_LOOK = "group cursor-pointer border-0 bg-transparent";
const TOGGLE_RAIL_LAYOUT: LayoutProps = {
  display: { base: "none", js: "inline-flex", print: "none!" },
  minH: 44,
  minW: 44,
  align: { base: "center", "rail-collapsed": "start" },
  gap: 8,
  px: 4,
  py: 0,
  direction: { "rail-collapsed": "col" },
  p: { "rail-collapsed": 0, "rail-short": 0 },
};
const TOGGLE_BAR_LAYOUT: LayoutProps = {
  display: { base: "none", js: "inline-flex", print: "none!" },
  minH: 44,
  minW: 44,
  align: "center",
  gap: { base: 8, tiny: 4 },
  px: 4,
  py: 0,
  p: { "max-rail": 0 },
  ml: { tablet: "auto" },
  pl: { tablet: 20, "max-phone": 16, narrow: 8, tiny: 8 },
  flex: { narrow: "none" },
  justify: { narrow: "end" },
};
const TOGGLE_BAR_LOOK =
  "tablet:border-l tablet:border-dotted tablet:border-border-subtle max-phone:border-l max-phone:border-dotted max-phone:border-border-subtle";
const LABEL_RAIL_LAYOUT: LayoutProps = {
  minW: { base: "toggle-label", "rail-collapsed": 0 },
};
const LABEL_BAR_LAYOUT: LayoutProps = {
  minW: { base: "toggle-label", narrow: 0 },
};
const LABEL_BAR_LOOK =
  "max-phone:knob-lead tiny:knob-lead-tight max-phone:before:rounded-1 max-phone:before:bg-toggle-knob max-phone:before:align-knob max-phone:before:shadow-knob-edge max-phone:before:content-empty max-phone:group-aria-checked:before:bg-toggle-knob-on max-phone:group-aria-checked:before:shadow-none";

/* Rail: fixed to the page column's right edge, so it stays whole at the page
   foot; its height reserves the 63px desktop footer hairline. The spare height
   splits between head, body and foot. Steps tighten it as the viewport gets
   shorter (850, 760, 640, 479px), and the collapsed strip stacks from the top. */
const RAIL_LAYOUT: LayoutProps = {
  position: "fixed",
  top: 0,
  left: "rail-left",
  h: "rail-height",
  w: "rail-width",
  display: { base: "flex", "max-rail": "none", print: "none!" },
  direction: "col",
  justify: { base: "between", "rail-collapsed": "start" },
  align: { "rail-collapsed": "start" },
  gap: {
    base: 40,
    "rail-850": 28,
    "rail-short": 16,
    "rail-640": 8,
    "rail-479": 8,
  },
  pt: {
    base: 56,
    "rail-850": 32,
    "rail-short": 16,
    "rail-640": 12,
    "rail-479": 8,
  },
  pb: {
    base: 32,
    "rail-850": 20,
    "rail-short": 12,
    "rail-640": 8,
    "rail-479": 4,
  },
  scrollPb: { "rail-short": 64 },
  flexShrink: { "*": 0 },
};
const RAIL_LOOK =
  "z-rail overflow-x-hidden overflow-y-auto overscroll-contain transition-rail-box duration-rail ease-out rail-short:scrollbar-rail";
const RAIL_HEAD_LAYOUT: LayoutProps = {
  display: "flex",
  align: { base: "start", "rail-collapsed": "start" },
  direction: { "rail-collapsed": "col" },
  justify: "between",
  gap: { base: 8, "rail-collapsed": 12, "rail-short:rail-collapsed": 8 },
};
const RAIL_MARK_LAYOUT: LayoutProps = {
  display: "flex",
  direction: "col",
  minH: 44,
  minW: 44,
  align: "start",
  justify: "center",
};
const RAIL_TOGGLE_LAYOUT: LayoutProps = {
  display: { base: "none", js: "inline-flex", print: "none!" },
  h: 44,
  minW: { base: 44, "rail-collapsed": 56 },
  flex: "none",
  align: "center",
  justify: { base: "center", "rail-collapsed": "start" },
  direction: { "rail-collapsed": "row" },
  gap: 4,
  py: 0,
  pr: 2,
  pl: 12,
  p: { "rail-collapsed": 0 },
};
const RAIL_TOGGLE_LOOK =
  "cursor-pointer border-0 border-l border-dotted border-border-subtle bg-transparent transition-text-color duration-ledger ease-out rail-collapsed:border-t rail-collapsed:border-l-0";
const RAIL_BODY_LAYOUT: LayoutProps = {
  gap: {
    base: "rail-stack",
    "rail-850": 24,
    "rail-short": 16,
    "rail-640": 8,
    "rail-479": 8,
  },
  display: { "rail-collapsed": "none" },
  flexShrink: { "*": 0 },
};
const RAIL_NAV_LAYOUT: LayoutProps = {
  justifyItems: "start",
  columns: { "rail-640": "halves" },
  gapX: { "rail-640": 12 },
};
const RAIL_BLOCK_LAYOUT: LayoutProps = {
  w: { base: "fit", "rail-640": "auto" },
  justifyItems: "start",
  columns: { "rail-640": "halves" },
  gapX: { "rail-640": 12 },
};
/* Rail links: the hit box is 44-48px tall, wider by padding that a negative margin takes back. */
const RAIL_LINK_LAYOUT: LayoutProps = {
  display: "inline-flex",
  minH: { base: 48, "rail-850": 44, "rail-short": 44 },
  align: "center",
  py: 12,
};
const RAIL_NAV_LINK_LAYOUT: LayoutProps = {
  ...RAIL_LINK_LAYOUT,
  mr: "-12",
  minW: 44,
  pr: 12,
};
const RAIL_ELSEWHERE_LINK_LAYOUT: LayoutProps = {
  ...RAIL_LINK_LAYOUT,
  col: { "rail-640:last": "span-full" },
};
/* Elsewhere label: a dotted rule spans the block, so it ends at the widest link. */
const RAIL_LABEL_LAYOUT: LayoutProps = {
  mb: { base: 8, "rail-850": 4, "rail-short": 2, "rail-640": 0 },
  justifySelf: "stretch",
  pt: { base: 16, "rail-850": 12, "rail-short": 8, "rail-479": 4 },
  col: { "rail-640": "span-full" },
};
const RAIL_LABEL_LOOK = "border-0 border-t border-dotted border-border-subtle";
const RAIL_FOOT_LAYOUT: LayoutProps = {
  display: "flex",
  direction: {
    base: "col",
    "rail-short": "row",
    "rail-short:rail-collapsed": "col",
  },
  align: {
    "rail-collapsed": "start",
    "rail-short": "center",
    "rail-short:rail-collapsed": "start",
  },
  gap: {
    base: 8,
    "rail-850": 12,
    "rail-short": 8,
    "rail-short:rail-collapsed": 8,
  },
  pt: {
    base: 16,
    "rail-850": 12,
    "rail-short": 8,
    "rail-640": 8,
    "rail-479": 4,
  },
  pb: { "rail-short": 2, "rail-640": 0 },
  mt: { "rail-collapsed": "auto" },
  position: { "rail-short": "sticky" },
  bottom: { "rail-short": 0 },
};
const RAIL_FOOT_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:z-rail-foot rail-short:bg-surface-page";
/* Rail overflow cue: only on a viewport <=438px tall, where the expanded rail
   overflows; only its bottom strip is plated so it never covers the link above. */
const RAIL_CUE_LAYOUT: LayoutProps = {
  position: "absolute",
  right: 0,
  bottom: "full",
  mb: 2,
  minH: 44,
  minW: 44,
  align: "end",
  pt: 0,
  pr: 0,
  pb: 4,
  pl: 12,
};
const RAIL_CUE_LOOK =
  "z-rail-cue cursor-pointer rounded-none border-0 bg-transparent bg-cue-plate transition-text-color duration-ledger ease-out";
const RAIL_TIME_LAYOUT: LayoutProps = {
  alignSelf: { base: "start", "rail-short": "center" },
  pt: { base: 8, "rail-short": 0 },
  pl: { "rail-short": 8 },
  display: { "rail-collapsed": "flex" },
  direction: { "rail-collapsed": "col" },
  align: { "rail-collapsed": "start" },
};
const RAIL_TIME_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:border-t-0 rail-short:border-l";

/* Top bar (<=1024px): sticky one-row nav plus the theme toggle. */
const BAR_LAYOUT: LayoutProps = {
  display: { base: "none", "max-rail": "flex", print: "none!" },
  position: "sticky",
  top: 0,
  mx: { base: "-28", "max-phone": "-20" },
  wrap: "nowrap",
  align: "center",
  justify: "between",
  gap: { base: 8, tablet: 24, tiny: 4 },
  px: { base: 28, "max-phone": 20, narrow: 12, tiny: 12 },
  py: 8,
};
const BAR_LOOK =
  "z-bar border-0 border-b border-solid border-border-subtle bg-surface-page";
const BAR_NAV_LAYOUT: LayoutProps = {
  display: "flex",
  wrap: "nowrap",
  gapX: { base: 16, tablet: 28, narrow: 8, tiny: 4 },
  gapY: 2,
  flex: { tablet: "none" },
  justify: { tablet: "start" },
  pr: { tablet: 0 },
};
const BAR_LINK_LAYOUT: LayoutProps = {
  mr: "-12",
  display: "inline-flex",
  minH: 44,
  minW: 44,
  align: "center",
  gap: { base: 4, tiny: 2 },
  py: 8,
  pr: 12,
};

function ThemeToggle({
  theme,
  onToggleTheme,
  placement,
}: {
  theme: Theme;
  onToggleTheme: () => void;
  placement: "rail" | "bar";
}) {
  const bar = placement === "bar";
  const dark = theme === "dark";
  return (
    <Typography
      as="button"
      preset="toggle"
      type="button"
      {...(bar ? TOGGLE_BAR_LAYOUT : TOGGLE_RAIL_LAYOUT)}
      className={cx(TOGGLE_LOOK, bar && TOGGLE_BAR_LOOK)}
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={
        dark ? "Dark theme — switch to light" : "Light theme — switch to dark"
      }
      onClick={onToggleTheme}
    >
      <Box
        as="span"
        position="relative"
        w={36}
        h={18}
        flex="none"
        display={bar ? { "max-phone": "none" } : undefined}
        className="rounded-2 border border-toggle-track bg-transparent transition-border-color duration-hover ease-out group-aria-checked:border-toggle-track-on"
        aria-hidden="true"
      >
        <Box
          as="span"
          position="absolute"
          top={2}
          left={2}
          h={12}
          w={14}
          className="rounded-1 bg-toggle-knob shadow-knob-edge transition-knob duration-hover ease-out group-aria-checked:translate-x-16 group-aria-checked:bg-toggle-knob-on group-aria-checked:shadow-none"
          aria-hidden="true"
        />
      </Box>
      <Typography
        as="span"
        preset={bar ? "toggleLabelBar" : "toggleLabelRail"}
        {...(bar ? LABEL_BAR_LAYOUT : LABEL_RAIL_LAYOUT)}
        className={bar ? LABEL_BAR_LOOK : undefined}
        aria-hidden="true"
      >
        <Typography preset="controlLabel" as="span">
          {dark ? "Dark" : "Light"}
        </Typography>
      </Typography>
    </Typography>
  );
}

/**
 * Marginalia rail (direction A, decided 12 Dec 2026): sticky sidebar with
 * real content only — section nav with scroll-spy (text labels only: no
 * icons, no numbers, adversarial review 12 Dec 2026; Letture is an
 * internal section outside the sidebar, so the rail omits it and
 * leaves it unmarked while the top bar keeps it) and the Elsewhere
 * contact routes — plus
 * the theme toggle. Collapsible on desktop: the collapsed rail stays as a
 * thin strip with the LB mark, the expand toggle and the theme switch, so
 * the affordance to reopen never disappears. Without JS the rail is fully
 * expanded and neither toggle renders. On mobile it becomes a one-row
 * sticky top bar — visible section nav + theme toggle, no name repeated
 * above the h1, no hamburger.
 */
export function SiteHeader({
  activeId,
  theme,
  railExpanded,
  onToggleTheme,
  onToggleRail,
  onNavigate,
  topbar,
  navItems,
  aboutLinks,
  signature,
}: SiteHeaderProps) {
  // Rail overflow cue (review90 V01/V02): a real button, not a
  // pseudo-element tag in link ink over a fade. It only renders
  // (CSS) where the expanded rail actually overflows (<=438px
  // tall); activating it scrolls the rail to its end and lands
  // focus on the revealed Instagram link, then it steps aside.
  const railRef = useRef<HTMLElement>(null);
  const [railAtEnd, setRailAtEnd] = useState(false);
  const syncRailEnd = () => {
    const rail = railRef.current;
    if (rail) {
      setRailAtEnd(rail.scrollTop + rail.clientHeight >= rail.scrollHeight - 2);
    }
  };
  useEffect(() => {
    syncRailEnd();
    window.addEventListener("resize", syncRailEnd);
    return () => window.removeEventListener("resize", syncRailEnd);
  }, [railExpanded]);
  const showRailEnd = () => {
    const rail = railRef.current;
    if (!rail) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rail.scrollTo({
      top: rail.scrollHeight,
      behavior: reduced ? "auto" : "smooth",
    });
    rail
      .querySelector<HTMLElement>("#rail-elsewhere a:last-child")
      ?.focus({ preventScroll: true });
  };
  return (
    <>
      {/* Labelled complementary landmark (review85 V06): the
          folded rail still announces what it is, and the body
          below is inert + aria-hidden while folded — display:none
          alone left the state implicit for AT. */}
      <Typography
        as="aside"
        preset="railText"
        {...RAIL_LAYOUT}
        className={RAIL_LOOK}
        aria-label="Sidebar"
        ref={railRef}
        onScroll={syncRailEnd}
      >
        <Box {...RAIL_HEAD_LAYOUT}>
          <Typography
            as="a"
            preset="railMarkLink"
            {...RAIL_MARK_LAYOUT}
            href="#home"
            onClick={() => onNavigate("home")}
          >
            <Typography preset="railMark" as="span">
              {signature.mark}
            </Typography>
            <SignatureRule mt={{ base: 8, "rail-479": 4 }} aria-hidden="true" />
            <Typography preset="railNote" as="span">
              {signature.note}
            </Typography>
          </Typography>
          <Typography
            as="button"
            preset="railToggle"
            type="button"
            {...RAIL_TOGGLE_LAYOUT}
            className={RAIL_TOGGLE_LOOK}
            aria-expanded={railExpanded}
            aria-controls="rail-body"
            // One wording everywhere: visible label, accessible
            // name and tooltip all say Collapse/Expand sidebar,
            // and the visible text stays inside the accessible name.
            aria-label={railExpanded ? "Collapse sidebar" : "Expand sidebar"}
            title={railExpanded ? "Collapse sidebar" : "Expand sidebar"}
            onClick={onToggleRail}
          >
            {/* Visible label stays short enough for the rail
                ("Collapse" / "Expand"); the accessible name and
                tooltip carry the full "Collapse/Expand sidebar". */}
            <span aria-hidden="true">
              <Typography preset="controlLabel" as="span">
                {railExpanded ? "Collapse" : "Expand"}
              </Typography>
            </span>
            <Typography
              as="span"
              preset="railChevron"
              className="raise-chevron"
              aria-hidden="true"
            >
              {railExpanded ? "›" : "‹"}
            </Typography>
          </Typography>
        </Box>

        <Stack
          {...RAIL_BODY_LAYOUT}
          id="rail-body"
          inert={!railExpanded}
          aria-hidden={!railExpanded || undefined}
        >
          <Grid as="nav" {...RAIL_NAV_LAYOUT} aria-label="Sections">
            {navItems
              .filter((item) => item.id !== "letture")
              .map((item) => (
                <Typography
                  as="a"
                  key={item.id}
                  preset={
                    !topbar && activeId === item.id
                      ? "railNavLinkCurrent"
                      : "railNavLink"
                  }
                  {...RAIL_NAV_LINK_LAYOUT}
                  href={`#${item.id}`}
                  aria-current={
                    !topbar && activeId === item.id ? "true" : undefined
                  }
                  onClick={() => onNavigate(item.id)}
                >
                  {/* Label span (review91 V01): the >=44px hit box grows
                  by compensated padding; hover/current underlines
                  stay on the text, never across the padding. */}
                  <Typography preset="navItem" as="span">
                    {item.label}
                  </Typography>
                </Typography>
              ))}
          </Grid>

          <Grid {...RAIL_BLOCK_LAYOUT} id="rail-elsewhere">
            <Box {...RAIL_LABEL_LAYOUT} className={RAIL_LABEL_LOOK}>
              <Typography preset="railHeading" as="span" aria-hidden="true">
                Elsewhere
              </Typography>
            </Box>
            {aboutLinks.map((link) => (
              <ExternalLink
                key={link.href}
                preset="railElsewhereLink"
                {...RAIL_ELSEWHERE_LINK_LAYOUT}
                href={link.href}
              >
                <Typography preset="elsewhereLink" as="span">
                  {link.label}
                </Typography>
                <ExtIcon />
              </ExternalLink>
            ))}
          </Grid>
        </Stack>

        {/* Rail foot: toggle + Milan time as one unit, so a low
            viewport can pin it while the rail scrolls (review87). */}
        <Stack {...RAIL_FOOT_LAYOUT} className={RAIL_FOOT_LOOK}>
          {/* Real control in secondary ink (review90 V01/V02):
              no accent-ink tag, no fade over the Instagram link.
              Hidden unless the rail overflows; gone at its end. */}
          <Typography
            as="button"
            preset="railCue"
            type="button"
            {...RAIL_CUE_LAYOUT}
            display={
              railAtEnd
                ? { base: "none", "rail-collapsed": "none!" }
                : {
                    base: "none",
                    "rail-438:js": "inline-flex",
                    "rail-collapsed": "none!",
                  }
            }
            className={RAIL_CUE_LOOK}
            aria-label="Show more in sidebar"
            onClick={showRailEnd}
          >
            <Typography
              as="span"
              preset="flow"
              pt={{ "rail-438": 4 }}
              className="rail-438:border-0 rail-438:border-t rail-438:border-dotted rail-438:border-border-subtle"
              aria-hidden="true"
            >
              More ↓
            </Typography>
          </Typography>
          <ThemeToggle
            theme={theme}
            onToggleTheme={onToggleTheme}
            placement="rail"
          />
          <MilanTime
            preset="clockRail"
            {...RAIL_TIME_LAYOUT}
            className={RAIL_TIME_LOOK}
          />
        </Stack>
      </Typography>

      <Box as="header" {...BAR_LAYOUT} className={BAR_LOOK}>
        <Typography
          as="nav"
          preset="barNavText"
          {...BAR_NAV_LAYOUT}
          aria-label="Sections"
        >
          {/* No Home in the top bar (round-3 review): the hero is the
              top of the page and the bar's five labels stay >=13px
              even at 320px. */}
          {navItems
            .filter((item) => item.id !== "home")
            .map((item) => (
              <Typography
                as="a"
                key={item.id}
                preset={
                  topbar && activeId === item.id ? "barLinkCurrent" : "barLink"
                }
                {...BAR_LINK_LAYOUT}
                href={`#${item.id}`}
                aria-current={
                  topbar && activeId === item.id ? "true" : undefined
                }
                onClick={() => onNavigate(item.id)}
              >
                <Typography preset="navItem" as="span">
                  {item.label}
                </Typography>
              </Typography>
            ))}
        </Typography>
        <ThemeToggle
          theme={theme}
          onToggleTheme={onToggleTheme}
          placement="bar"
        />
      </Box>
    </>
  );
}
