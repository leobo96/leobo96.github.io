import { useEffect, useRef, useState } from "react";
import type { NavId } from "#/modules/_shared/lib/content/model";
import type { Theme } from "#/modules/_shared/lib/theme/theme";
import { cx, tv } from "tailwind-variants/lite";
import { ExternalLink } from "@leobo96/design-system/src/components/ExternalLink";
import { Icon } from "@leobo96/design-system/src/components/Icon";
import { MilanTime } from "@leobo96/design-system/src/components/MilanTime";
import { SignatureRule } from "@leobo96/design-system/src/components/SignatureRule";
import {
  Typography,
  typeRole,
} from "@leobo96/design-system/src/components/Typography";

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

/* Layout, look and text sit on different elements: a wrapper carries the layout, the
   element inside it the look. Where an element needs its own box and a role (a link's
   hit area), the role's classes join its layout through `typeRole`. */

/* Theme toggle. Rail: stacks in the 64px collapsed strip, tightens on a short viewport.
   Top bar: a dotted divider from tablet down, the plate becomes a small square on phones.
   `wrap` is the 44px hit box, `button` the look (divider, cursor), `inner` the padded row. */
const toggle = tv({
  slots: {
    wrap: "hidden js:inline-grid grid-cols-fill print:hidden! min-h-size-44 min-w-size-44",
    button: "group cursor-pointer border-0 bg-transparent",
    inner: "flex h-full items-center gap-8 px-4 py-0",
    trackBox: "relative grid h-size-18 w-size-36 flex-none",
    track:
      "rounded-2 border border-toggle-track bg-transparent transition-border-color duration-hover ease-out group-aria-checked:border-toggle-track-on",
    trackInner: "relative block h-full w-full",
    knobBox: "absolute top-2 left-2 grid h-size-12 w-size-14",
    knob: "rounded-1 bg-toggle-knob shadow-knob-edge transition-knob duration-hover ease-out group-aria-checked:translate-x-16 group-aria-checked:bg-toggle-knob-on group-aria-checked:shadow-none",
    label: "min-w-size-toggle-label",
    labelLook: "",
  },
  variants: {
    bar: {
      true: {
        wrap: "narrow:flex-none tablet:ml-auto",
        button:
          "tablet:border-l tablet:border-dotted tablet:border-border-subtle max-phone:border-l max-phone:border-dotted max-phone:border-border-subtle",
        inner:
          "tiny:gap-4 max-rail:p-0 max-phone:pl-16 narrow:justify-end narrow:pl-8 tablet:pl-20 tiny:pl-8",
        trackBox: "max-phone:hidden",
        label: "narrow:min-w-size-0",
        labelLook:
          "max-phone:knob-lead tiny:knob-lead-tight max-phone:before:rounded-1 max-phone:before:bg-toggle-knob max-phone:before:align-knob max-phone:before:shadow-knob-edge max-phone:before:content-empty max-phone:group-aria-checked:before:bg-toggle-knob-on max-phone:group-aria-checked:before:shadow-none",
      },
      false: {
        inner:
          "rail-collapsed:flex-col rail-collapsed:items-start rail-collapsed:p-0 rail-short:p-0",
        label: "rail-collapsed:min-w-size-0",
      },
    },
  },
});

/* Rail, collapse toggle and Milan time: the same wrapper, look, inner row layering. */
const RAIL_TOGGLE_WRAP =
  "hidden js:inline-grid print:hidden! h-size-44 min-w-size-44 flex-none rail-collapsed:min-w-size-56";
const RAIL_TOGGLE_LOOK =
  "cursor-pointer border-0 border-l border-dotted border-border-subtle bg-transparent transition-text-color duration-ledger ease-out rail-collapsed:border-t rail-collapsed:border-l-0";
const RAIL_TOGGLE_INNER =
  "flex h-full items-center justify-center rail-collapsed:justify-start gap-4 py-0 pr-2 pl-12 rail-collapsed:p-0";

/* Rail: fixed to the page column's right edge, so it stays whole at the page
   foot; its height reserves the 63px desktop footer hairline. The fixed box owns
   the width and left transition of the collapse; the aside inside it is the
   scroller; the row inside that spreads the spare height between head, body and
   foot. Steps tighten it as the viewport gets shorter (850, 760, 640, 479px), and
   the collapsed strip stacks from the top. */
const RAIL_BOX =
  "fixed top-0 left-rail-left z-rail grid h-size-rail-height w-size-rail-width max-rail:hidden print:hidden!";
const RAIL_BOX_TRANSITION = "transition-rail-box duration-rail ease-out";
const RAIL_SCROLLER =
  "overflow-x-hidden overflow-y-auto overscroll-contain rail-short:scroll-pb-64 rail-short:scrollbar-rail";
const RAIL_ROW =
  "flex min-h-full flex-col justify-between gap-40 pt-56 pb-32 *:shrink-0 rail-collapsed:items-start rail-collapsed:justify-start rail-479:gap-8 rail-479:pt-8 rail-479:pb-4 rail-640:gap-8 rail-640:pt-12 rail-640:pb-8 rail-850:gap-28 rail-850:pt-32 rail-850:pb-20 rail-short:gap-16 rail-short:pt-16 rail-short:pb-12";
const RAIL_HEAD =
  "flex items-start justify-between gap-8 rail-collapsed:flex-col rail-collapsed:gap-12 rail-short:rail-collapsed:gap-8";
const RAIL_MARK =
  "flex min-h-size-44 min-w-size-44 flex-col items-start justify-center";
const RAIL_BODY =
  "flex flex-col gap-rail-stack *:shrink-0 rail-collapsed:hidden rail-479:gap-8 rail-640:gap-8 rail-850:gap-24 rail-short:gap-16";
const RAIL_NAV =
  "grid justify-items-start rail-640:grid-cols-halves rail-640:gap-x-12";
const RAIL_BLOCK =
  "grid w-fit justify-items-start rail-640:w-auto rail-640:grid-cols-halves rail-640:gap-x-12";
/* Rail links: the hit box is 44-48px tall, wider by padding that a negative margin takes back. */
const RAIL_LINK =
  "inline-flex min-h-size-48 items-center py-12 rail-850:min-h-size-44 rail-short:min-h-size-44";
const RAIL_NAV_LINK = cx(RAIL_LINK, "-mr-12 min-w-size-44 pr-12");
const RAIL_ELSEWHERE_LINK = cx(RAIL_LINK, "rail-640:last:col-span-full");
/* Elsewhere label: a dotted rule spans the block, so it ends at the widest link. */
const RAIL_LABEL_PLACE =
  "mb-8 justify-self-stretch rail-640:col-span-full rail-640:mb-0 rail-850:mb-4 rail-short:mb-2";
const RAIL_LABEL_LOOK = "border-0 border-t border-dotted border-border-subtle";
const RAIL_LABEL_PAD = "pt-16 rail-479:pt-4 rail-850:pt-12 rail-short:pt-8";
/* Rail foot: the toggle and the Milan time as one unit, so a low viewport can pin
   it while the rail scrolls (review87). `PLACE` is the flex item (sticky), then the
   look, then the row. */
const RAIL_FOOT_PLACE =
  "rail-collapsed:mt-auto rail-short:sticky rail-short:bottom-12 rail-short:z-rail-foot rail-640:bottom-8 rail-479:bottom-4";
const RAIL_FOOT_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:bg-surface-page";
const RAIL_FOOT_ROW =
  "relative flex flex-col gap-8 pt-16 rail-collapsed:items-start rail-479:pt-4 rail-640:pt-8 rail-640:pb-0 rail-850:gap-12 rail-850:pt-12 rail-short:flex-row rail-short:items-center rail-short:gap-8 rail-short:pt-8 rail-short:pb-2 rail-short:rail-collapsed:flex-col rail-short:rail-collapsed:items-start rail-short:rail-collapsed:gap-8";
/* Rail overflow cue: only on a viewport <=438px tall, where the expanded rail
   overflows; only its bottom strip is plated so it never covers the link above. */
const RAIL_CUE_PLACE =
  "absolute right-0 bottom-full z-rail-cue mb-2 min-h-size-44 min-w-size-44";
const RAIL_CUE_LOOK =
  "cursor-pointer rounded-none border-0 bg-transparent bg-cue-plate transition-text-color duration-ledger ease-out";
const RAIL_CUE_INNER = "flex h-full items-end pt-0 pr-0 pb-4 pl-12";
const RAIL_CUE_LABEL_LOOK =
  "rail-438:border-0 rail-438:border-t rail-438:border-dotted rail-438:border-border-subtle";
const RAIL_CUE_LABEL_PAD = "block rail-438:pt-4";
const RAIL_TIME_PLACE = "self-start rail-short:self-center";
const RAIL_TIME_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:border-t-0 rail-short:border-l";
const RAIL_TIME_PAD = "pt-8 rail-short:pt-0 rail-short:pl-8";

/* Top bar (<=1024px): sticky one-row nav plus the theme toggle. `BAR_PLACE` is the
   full-bleed sticky strip, `BAR_LOOK` its plate and hairline, `BAR_ROW` the padded row. */
const BAR_PLACE =
  "sticky top-0 z-bar -mx-28 hidden max-rail:block max-phone:-mx-20 print:hidden!";
const BAR_LOOK =
  "border-0 border-b border-solid border-border-subtle bg-surface-page";
const BAR_ROW =
  "flex flex-nowrap items-center justify-between gap-8 px-28 py-8 max-phone:px-20 narrow:px-12 tablet:gap-24 tiny:gap-4 tiny:px-12";
const BAR_NAV =
  "flex flex-nowrap gap-x-16 gap-y-2 narrow:gap-x-8 tablet:flex-none tablet:justify-start tablet:gap-x-28 tablet:pr-0 tiny:gap-x-4";
const BAR_LINK =
  "-mr-12 inline-flex min-h-size-44 min-w-size-44 items-center gap-4 py-8 pr-12 tiny:gap-2";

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
  const t = toggle({ bar });
  return (
    <span className={t.wrap()}>
      <button
        type="button"
        className={cx(t.button(), typeRole("toggle"))}
        role="switch"
        aria-checked={dark}
        aria-label="Dark mode"
        title={
          dark ? "Dark theme — switch to light" : "Light theme — switch to dark"
        }
        onClick={onToggleTheme}
      >
        <span className={t.inner()}>
          <span className={t.trackBox()} aria-hidden="true">
            <span className={t.track()}>
              <span className={t.trackInner()}>
                <span className={t.knobBox()}>
                  <span className={t.knob()} />
                </span>
              </span>
            </span>
          </span>
          <span
            className={cx(
              t.label(),
              typeRole(bar ? "toggleLabelBar" : "toggleLabelRail"),
            )}
            aria-hidden="true"
          >
            <span className={t.labelLook()}>
              <Typography preset="controlLabel" as="span">
                {dark ? "Dark" : "Light"}
              </Typography>
            </span>
          </span>
        </span>
      </button>
    </span>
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
export function Navigation({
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
  // syncRailEnd reads a ref and only sets state; the rail overflow must be re-measured whenever it expands or collapses.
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
      {/* layout-look-exception: rail-box-transition */}
      <div className={cx(RAIL_BOX, RAIL_BOX_TRANSITION)}>
        <aside
          className={cx(RAIL_SCROLLER, typeRole("railText"))}
          aria-label="Sidebar"
          ref={railRef}
          onScroll={syncRailEnd}
        >
          <div className={RAIL_ROW}>
            <div className={RAIL_HEAD}>
              <a
                className={cx(RAIL_MARK, typeRole("railMarkLink"))}
                href="#home"
                onClick={() => onNavigate("home")}
              >
                <Typography preset="railMark" as="span">
                  {signature.mark}
                </Typography>
                <span className="mt-8 rail-479:mt-4">
                  <SignatureRule />
                </span>
                <Typography preset="railNote" as="span">
                  {signature.note}
                </Typography>
              </a>
              <span className={RAIL_TOGGLE_WRAP}>
                <button
                  type="button"
                  className={cx(RAIL_TOGGLE_LOOK, typeRole("railToggle"))}
                  aria-expanded={railExpanded}
                  aria-controls="rail-body"
                  // One wording everywhere: visible label, accessible
                  // name and tooltip all say Collapse/Expand sidebar,
                  // and the visible text stays inside the accessible name.
                  aria-label={
                    railExpanded ? "Collapse sidebar" : "Expand sidebar"
                  }
                  title={railExpanded ? "Collapse sidebar" : "Expand sidebar"}
                  onClick={onToggleRail}
                >
                  <span className={RAIL_TOGGLE_INNER}>
                    {/* Visible label stays short enough for the rail
                        ("Collapse" / "Expand"); the accessible name and
                        tooltip carry the full "Collapse/Expand sidebar". */}
                    <span aria-hidden="true">
                      <Typography preset="controlLabel" as="span">
                        {railExpanded ? "Collapse" : "Expand"}
                      </Typography>
                    </span>
                    <span
                      className={cx("raise-chevron", typeRole("railChevron"))}
                      aria-hidden="true"
                    >
                      {railExpanded ? "›" : "‹"}
                    </span>
                  </span>
                </button>
              </span>
            </div>

            <div
              className={RAIL_BODY}
              id="rail-body"
              inert={!railExpanded}
              aria-hidden={!railExpanded || undefined}
            >
              <nav className={RAIL_NAV} aria-label="Sections">
                {navItems
                  .filter((item) => item.id !== "letture")
                  .map((item) => (
                    <a
                      key={item.id}
                      className={cx(
                        RAIL_NAV_LINK,
                        typeRole(
                          !topbar && activeId === item.id
                            ? "railNavLinkCurrent"
                            : "railNavLink",
                        ),
                      )}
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
                    </a>
                  ))}
              </nav>

              <div className={RAIL_BLOCK} id="rail-elsewhere">
                <div className={RAIL_LABEL_PLACE}>
                  <div className={RAIL_LABEL_LOOK}>
                    <div className={RAIL_LABEL_PAD}>
                      <Typography
                        preset="railHeading"
                        as="span"
                        aria-hidden="true"
                      >
                        Elsewhere
                      </Typography>
                    </div>
                  </div>
                </div>
                {aboutLinks.map((link) => (
                  <ExternalLink
                    key={link.href}
                    className={cx(
                      RAIL_ELSEWHERE_LINK,
                      typeRole("railElsewhereLink"),
                    )}
                    href={link.href}
                  >
                    <Typography preset="elsewhereLink" as="span">
                      {link.label}
                    </Typography>
                    <Icon id="external" />
                  </ExternalLink>
                ))}
              </div>
            </div>

            <div className={RAIL_FOOT_PLACE}>
              <div className={RAIL_FOOT_LOOK}>
                <div className={RAIL_FOOT_ROW}>
                  {/* Real control in secondary ink (review90 V01/V02):
                      no accent-ink tag, no fade over the Instagram link.
                      Hidden unless the rail overflows; gone at its end. */}
                  <span
                    className={cx(
                      RAIL_CUE_PLACE,
                      railAtEnd
                        ? "hidden rail-collapsed:hidden!"
                        : "hidden rail-438:js:inline-grid rail-collapsed:hidden!",
                    )}
                  >
                    <button
                      type="button"
                      className={cx(RAIL_CUE_LOOK, typeRole("railCue"))}
                      aria-label="Show more in sidebar"
                      onClick={showRailEnd}
                    >
                      <span className={RAIL_CUE_INNER}>
                        <span
                          className={RAIL_CUE_LABEL_LOOK}
                          aria-hidden="true"
                        >
                          <span className={RAIL_CUE_LABEL_PAD}>More ↓</span>
                        </span>
                      </span>
                    </button>
                  </span>
                  <ThemeToggle
                    theme={theme}
                    onToggleTheme={onToggleTheme}
                    placement="rail"
                  />
                  <div className={RAIL_TIME_PLACE}>
                    <div className={RAIL_TIME_LOOK}>
                      <div className={RAIL_TIME_PAD}>
                        <MilanTime place="rail" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <header className={BAR_PLACE}>
        <div className={BAR_LOOK}>
          <div className={BAR_ROW}>
            <nav
              className={cx(BAR_NAV, typeRole("barNavText"))}
              aria-label="Sections"
            >
              {/* No Home in the top bar (round-3 review): the hero is the
                  top of the page and the bar's five labels stay >=13px
                  even at 320px. */}
              {navItems
                .filter((item) => item.id !== "home")
                .map((item) => (
                  <a
                    key={item.id}
                    className={cx(
                      BAR_LINK,
                      typeRole(
                        topbar && activeId === item.id
                          ? "barLinkCurrent"
                          : "barLink",
                      ),
                    )}
                    href={`#${item.id}`}
                    aria-current={
                      topbar && activeId === item.id ? "true" : undefined
                    }
                    onClick={() => onNavigate(item.id)}
                  >
                    <Typography preset="navItem" as="span">
                      {item.label}
                    </Typography>
                  </a>
                ))}
            </nav>
            <ThemeToggle
              theme={theme}
              onToggleTheme={onToggleTheme}
              placement="bar"
            />
          </div>
        </div>
      </header>
    </>
  );
}
