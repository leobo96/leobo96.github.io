// Site navigation: rail + top bar. Contains the theme toggle,
// Elsewhere links, and the collapsed rail overflow cue.
// Layout, look and text sit on different elements.
import { useEffect, useRef, useState } from "react";
import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "@leobo96/design-system/src/components/ExternalLink";
import { Icon } from "@leobo96/design-system/src/components/Icon";
import { MilanTime } from "@leobo96/design-system/src/components/MilanTime";
import { SignatureRule } from "@leobo96/design-system/src/components/SignatureRule";
import { ThemeToggle } from "@leobo96/design-system/src/components/ThemeToggle";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import type { NavId } from "./types";
import type { Theme } from "./types";

type SiteHeaderProps = {
  activeId: NavId;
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

const RAIL_TOGGLE_WRAP =
  "hidden js:inline-grid print:hidden! h-size-44 min-w-size-44 flex-none rail-collapsed:min-w-size-56";
const RAIL_TOGGLE_LOOK =
  "cursor-pointer border-0 border-l border-dotted border-border-subtle bg-transparent transition-text-color duration-ledger ease-out rail-collapsed:border-t rail-collapsed:border-l-0";
const RAIL_TOGGLE_INNER =
  "flex h-full items-center justify-center rail-collapsed:justify-start gap-4 py-0 pr-2 pl-12 rail-collapsed:p-0";

const RAIL_BOX_LAYOUT =
  "fixed top-0 left-rail-left z-rail grid h-size-rail-height w-size-rail-width max-rail:hidden print:hidden!";
const RAIL_BOX_LOOK = "translate-x-0 rail-collapsed:-translate-x-full";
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
const RAIL_LINK =
  "inline-flex min-h-size-48 items-center py-12 rail-850:min-h-size-44 rail-short:min-h-size-44";
const RAIL_NAV_LINK = cx(RAIL_LINK, "-mr-12 min-w-size-44 pr-12");
const RAIL_ELSEWHERE_LINK = cx(RAIL_LINK, "rail-640:last:col-span-full");
const RAIL_LABEL_PLACE =
  "mb-8 justify-self-stretch rail-640:col-span-full rail-640:mb-0 rail-850:mb-4 rail-short:mb-2";
const RAIL_LABEL_LOOK = "border-0 border-t border-dotted border-border-subtle";
const RAIL_LABEL_PAD = "pt-16 rail-479:pt-4 rail-850:pt-12 rail-short:pt-8";
const RAIL_FOOT_PLACE =
  "rail-collapsed:mt-auto rail-short:sticky rail-short:bottom-12 rail-short:z-rail-foot rail-640:bottom-8 rail-479:bottom-4";
const RAIL_FOOT_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:bg-surface-page";
const RAIL_FOOT_ROW =
  "relative flex flex-col gap-8 pt-16 rail-collapsed:items-start rail-479:pt-4 rail-640:pt-8 rail-640:pb-0 rail-850:gap-12 rail-850:pt-12 rail-short:flex-row rail-short:items-center rail-short:gap-8 rail-short:pt-8 rail-short:pb-2 rail-short:rail-collapsed:flex-col rail-short:rail-collapsed:items-start rail-short:rail-collapsed:gap-8";
const RAIL_CUE_PLACE =
  "absolute right-0 bottom-full z-rail-cue mb-2 min-h-size-44 min-w-size-44";
const RAIL_CUE_LOOK =
  "cursor-pointer border-0 bg-transparent bg-cue-plate transition-text-color duration-ledger ease-out";
const RAIL_CUE_INNER = "flex h-full items-end pt-0 pr-0 pb-4 pl-12";
const RAIL_CUE_LABEL_LOOK =
  "rail-438:border-0 rail-438:border-t rail-438:border-dotted rail-438:border-border-subtle";
const RAIL_CUE_LABEL_PAD = "block rail-438:pt-4";
const RAIL_TIME_PLACE = "self-start rail-short:self-center";
const RAIL_TIME_LOOK =
  "border-0 border-t border-dotted border-border-subtle rail-short:border-t-0 rail-short:border-l";
const RAIL_TIME_PAD = "pt-8 rail-short:pt-0 rail-short:pl-8";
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
      {/* layout-look-exception: rail-box-transition */}
      <div className={cx(RAIL_BOX_LAYOUT, RAIL_BOX_LOOK, RAIL_BOX_TRANSITION)}>
        <aside
          className={cx(RAIL_SCROLLER)}
          aria-label="Sidebar"
          ref={railRef}
          onScroll={syncRailEnd}
        >
          <div className={RAIL_ROW}>
            <div className={RAIL_HEAD}>
              <a
                className={cx(RAIL_MARK)}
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
                  className={cx(RAIL_TOGGLE_LOOK)}
                  aria-expanded={railExpanded}
                  aria-controls="rail-body"
                  aria-label={
                    railExpanded ? "Collapse sidebar" : "Expand sidebar"
                  }
                  title={railExpanded ? "Collapse sidebar" : "Expand sidebar"}
                  onClick={onToggleRail}
                >
                  <span className={RAIL_TOGGLE_INNER}>
                    <span aria-hidden="true">
                      <Typography preset="controlLabel" as="span">
                        {railExpanded ? "Collapse" : "Expand"}
                      </Typography>
                    </span>
                    <span className={cx("raise-chevron")} aria-hidden="true">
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
                      className={cx(RAIL_NAV_LINK)}
                      href={`#${item.id}`}
                      aria-current={
                        !topbar && activeId === item.id ? "true" : undefined
                      }
                      onClick={() => onNavigate(item.id)}
                    >
                      <Typography preset="navItem" as="span">
                        {item.label}
                      </Typography>
                    </a>
                  ))}
              </nav>

              <div
                className={cx(RAIL_BLOCK, "rail-438:pb-12")}
                id="rail-elsewhere"
              >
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
                  <div key={link.href} className={cx(RAIL_ELSEWHERE_LINK)}>
                    <ExternalLink
                      href={link.href}
                      aria-current={
                        activeId === "about" &&
                        link.href === window.location.href
                          ? "true"
                          : undefined
                      }
                    >
                      <Typography preset="elsewhereLink" as="span">
                        {link.label}
                      </Typography>
                      <Icon id="external" />
                    </ExternalLink>
                  </div>
                ))}
              </div>
            </div>

            <div className={RAIL_FOOT_PLACE}>
              <div className={RAIL_FOOT_LOOK}>
                <div className={RAIL_FOOT_ROW}>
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
                      className={cx(RAIL_CUE_LOOK)}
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
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <header className={BAR_PLACE}>
        <div className={BAR_LOOK}>
          <div className={BAR_ROW}>
            <nav className={cx(BAR_NAV)} aria-label="Sections">
              {navItems
                .filter((item) => item.id !== "home")
                .map((item) => (
                  <a
                    key={item.id}
                    className={cx(BAR_LINK)}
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
