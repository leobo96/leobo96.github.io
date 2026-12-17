import { useEffect, useRef, useState } from "react";
import { Typography } from "../components/Typography";
import type { NavId } from "../content";
import type { Theme } from "../theme";
import { EXT_ICON } from "./extIcon";
import { MilanTime } from "./MilanTime";
import { SIGNATURE_RULE } from "./signatureRule";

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

const TOGGLE_BASE =
  "group hidden min-h-44 min-w-44 cursor-pointer items-center gap-8 border-0 bg-transparent px-4 py-0 font-mono text-[13px] tracking-[0.04em] text-text-primary js:inline-flex print:hidden!";
/* Rail: stacks in the 64px collapsed strip, tightens on a short viewport. */
const TOGGLE_RAIL =
  "rail-collapsed:flex-col rail-collapsed:items-start rail-collapsed:p-0 rail-short:p-0";
/* Top bar: a dotted divider from tablet down, the plate becomes a small square on phones. */
const TOGGLE_BAR =
  "max-rail:p-0 tablet:ml-auto tablet:border-l tablet:border-dotted tablet:border-border-subtle tablet:pl-20 max-phone:border-l max-phone:border-dotted max-phone:border-border-subtle max-phone:pl-16 narrow:flex-none narrow:justify-end narrow:pl-8 tiny:gap-4 tiny:pl-8";
const LABEL_RAIL = "rail-collapsed:min-w-0 rail-short:leading-none";
const LABEL_BAR =
  "narrow:min-w-0 narrow:whitespace-nowrap max-phone:before:mr-8 max-phone:before:inline-block max-phone:before:h-[9px] max-phone:before:w-[9px] max-phone:before:rounded-[1px] max-phone:before:bg-toggle-knob max-phone:before:align-[-1px] max-phone:before:shadow-[inset_0_0_0_1.5px_var(--color-toggle-knob-edge)] max-phone:before:content-[''] max-phone:group-aria-checked:before:bg-toggle-knob-on max-phone:group-aria-checked:before:shadow-none tiny:before:mr-4";

/* Rail: fixed to the page column's right edge, so it stays whole at the page
   foot; its height reserves the 63px desktop footer hairline. The spare height
   splits between head, body and foot. Steps tighten it as the viewport gets
   shorter (850, 760, 640, 479px), and the collapsed strip stacks from the top. */
const RAIL =
  "fixed top-0 left-[calc((100vw-var(--spacing-rail-width)-var(--spacing-page-gap)-var(--spacing-content-max))/2+var(--spacing-content-max)+var(--spacing-page-gap))] z-40 flex h-[calc(100dvh-63px)] w-rail-width flex-col justify-between gap-40 overflow-x-hidden overflow-y-auto overscroll-contain pt-56 pb-32 font-mono text-[14px] leading-[1.5] transition-[width,left] duration-[var(--duration-rail)] ease-out *:shrink-0 rail-collapsed:items-start rail-collapsed:justify-start rail-850:gap-28 rail-850:pt-32 rail-850:pb-20 rail-short:scroll-pb-64 rail-short:gap-16 rail-short:pt-16 rail-short:pb-12 rail-short:[scrollbar-color:color-mix(in_oklch,var(--color-text-secondary)_45%,transparent)_transparent] rail-short:[scrollbar-width:thin] rail-640:gap-8 rail-640:pt-12 rail-640:pb-8 rail-479:gap-8 rail-479:pt-8 rail-479:pb-4 rail:[@media(max-width:1100px)]:text-[13px] max-rail:hidden print:hidden!";
const RAIL_HEAD =
  "flex items-start justify-between gap-8 rail-collapsed:flex-col rail-collapsed:items-start rail-collapsed:gap-12 rail-short:rail-collapsed:gap-8";
const RAIL_MARK =
  "flex min-h-44 min-w-44 flex-col items-start justify-center font-serif text-[28px] leading-[1.1] font-semibold text-text-primary no-underline rail-collapsed:text-[24px] rail-collapsed:whitespace-nowrap rail-479:text-[24px]";
const RAIL_TOGGLE =
  "hidden h-44 min-w-44 flex-none cursor-pointer items-center justify-center gap-4 border-0 border-l border-dotted border-border-subtle bg-transparent py-0 pr-2 pl-12 font-mono text-[13px] leading-none tracking-[0.02em] whitespace-nowrap text-text-secondary transition-[color] duration-[180ms] ease-out hover:text-accent-text-small js:inline-flex rail-collapsed:min-w-56 rail-collapsed:flex-row rail-collapsed:justify-start rail-collapsed:border-t rail-collapsed:border-l-0 rail-collapsed:p-0 print:hidden!";
const RAIL_BODY =
  "flex flex-col gap-rail-stack *:shrink-0 rail-collapsed:hidden rail-850:gap-24 rail-short:gap-16 rail-640:gap-8 rail-479:gap-8";
const RAIL_NAV =
  "grid justify-items-start rail-640:grid-cols-[1fr_1fr] rail-640:gap-x-12";
const RAIL_BLOCK =
  "grid w-fit justify-items-start rail-640:w-auto rail-640:grid-cols-[1fr_1fr] rail-640:gap-x-12";
/* Rail links: the hit box is 44-48px tall, wider by padding that a negative margin takes back. */
const RAIL_LINK_BASE =
  "inline-flex min-h-48 items-center py-12 rail-850:min-h-44 rail-short:min-h-44 rail-640:whitespace-nowrap rail:[@media(max-width:1100px)]:whitespace-nowrap";
const RAIL_NAV_LINK = `${RAIL_LINK_BASE} -mr-12 min-w-44 pr-12 no-underline`;
const RAIL_ELSEWHERE_LINK = `${RAIL_LINK_BASE} underline decoration-accent-primary decoration-1 underline-offset-[3px] text-text-secondary hover:text-accent-text-small rail-640:last:col-span-full`;
/* Elsewhere label: a dotted rule spans the block, so it ends at the widest link. */
const RAIL_LABEL =
  "mb-8 justify-self-stretch border-0 border-t border-dotted border-border-subtle pt-16 rail-850:mb-4 rail-850:pt-12 rail-short:mb-2 rail-short:pt-8 rail-640:col-span-full rail-640:mb-0 rail-479:pt-4";
/* Nav label underline: the 2px current rule or the 1px hover rule sits on the label only,
   never across the hit padding. */
const LABEL_CURRENT =
  "text-text-primary [&>span]:underline [&>span]:decoration-accent-primary [&>span]:decoration-2 [&>span]:underline-offset-[5px]";
const LABEL_HOVER =
  "text-text-secondary hover:text-accent-text-small hover:[&>span]:underline hover:[&>span]:decoration-accent-primary hover:[&>span]:decoration-1 hover:[&>span]:underline-offset-[3px]";
const RAIL_FOOT =
  "flex flex-col gap-8 border-0 border-t border-dotted border-border-subtle pt-16 rail-collapsed:mt-auto rail-collapsed:items-start rail-850:gap-12 rail-850:pt-12 rail-short:sticky rail-short:bottom-0 rail-short:z-[2] rail-short:flex-row rail-short:items-center rail-short:gap-8 rail-short:bg-surface-page rail-short:pt-8 rail-short:pb-2 rail-short:rail-collapsed:flex-col rail-short:rail-collapsed:items-start rail-short:rail-collapsed:gap-8 rail-640:pt-8 rail-640:pb-0 rail-479:pt-4";
/* Rail overflow cue: only on a viewport <=438px tall, where the expanded rail
   overflows; only its bottom strip is plated so it never covers the link above. */
const RAIL_CUE =
  "absolute right-0 bottom-[calc(100%+var(--spacing-2))] z-[3] min-h-44 min-w-44 cursor-pointer items-end rounded-none border-0 bg-transparent bg-[linear-gradient(to_top,var(--color-surface-page)_0,var(--color-surface-page)_26px,transparent_26px)] pt-0 pr-0 pb-4 pl-12 font-mono text-[13px] leading-none tracking-[0.14em] whitespace-nowrap text-text-secondary uppercase transition-[color] duration-[180ms] ease-out hover:text-accent-text-small rail-collapsed:hidden!";
const RAIL_TIME =
  "self-start border-0 border-t border-dotted border-border-subtle pt-8 font-mono text-[13px] text-text-secondary rail-collapsed:flex rail-collapsed:flex-col rail-collapsed:items-start rail-collapsed:leading-[1.35] rail-short:self-center rail-short:border-t-0 rail-short:border-l rail-short:pt-0 rail-short:pl-8 rail-short:leading-none rail-short:whitespace-nowrap rail-short:rail-collapsed:leading-[1.35]";

/* Top bar (<=1024px): sticky one-row nav plus the theme toggle. */
const BAR =
  "hidden sticky top-0 z-50 -mx-28 flex-nowrap items-center justify-between gap-8 border-0 border-b border-solid border-border-subtle bg-surface-page px-28 py-8 max-rail:flex tablet:gap-24 max-phone:-mx-20 max-phone:px-20 narrow:px-12 tiny:gap-4 tiny:px-12 print:hidden!";
const BAR_NAV =
  "flex flex-nowrap gap-x-16 gap-y-2 font-mono text-[13px] whitespace-nowrap tablet:flex-none tablet:justify-start tablet:gap-x-28 tablet:pr-0 narrow:gap-x-8 narrow:tracking-[-0.05em] tiny:gap-x-4 tiny:text-[12px] tiny:tracking-[-0.11em]";
const BAR_LINK =
  "-mr-12 inline-flex min-h-44 min-w-44 items-center gap-4 py-8 pr-12 no-underline tiny:gap-2";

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
    <button
      type="button"
      className={`${TOGGLE_BASE} ${bar ? TOGGLE_BAR : TOGGLE_RAIL}`}
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={
        dark ? "Dark theme — switch to light" : "Light theme — switch to dark"
      }
      onClick={onToggleTheme}
    >
      <span
        className={`relative w-[36px] h-[18px] flex-none rounded-[2px] border border-toggle-track bg-transparent transition-[border-color] duration-[var(--duration-hover)] ease-out group-aria-checked:border-toggle-track-on${bar ? " max-phone:hidden" : ""}`}
        aria-hidden="true"
      >
        <span
          className="absolute top-2 left-2 h-[12px] w-[14px] rounded-[1px] bg-toggle-knob shadow-[inset_0_0_0_1.5px_var(--color-toggle-knob-edge)] transition-[translate,background-color,box-shadow] duration-[var(--duration-hover)] ease-out group-aria-checked:translate-x-16 group-aria-checked:bg-toggle-knob-on group-aria-checked:shadow-none"
          aria-hidden="true"
        />
      </span>
      <span
        className={`min-w-[5ch] text-left ${bar ? LABEL_BAR : LABEL_RAIL}`}
        aria-hidden="true"
      >
        <Typography preset="controlLabel" as="span">
          {dark ? "Dark" : "Light"}
        </Typography>
      </span>
    </button>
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
      <aside
        className={RAIL}
        aria-label="Sidebar"
        ref={railRef}
        onScroll={syncRailEnd}
      >
        <div className={RAIL_HEAD}>
          <a
            className={RAIL_MARK}
            href="#home"
            onClick={() => onNavigate("home")}
          >
            <Typography preset="railMark" as="span">
              {signature.mark}
            </Typography>
            <span
              className={`${SIGNATURE_RULE} mt-8 rail-479:mt-4`}
              aria-hidden="true"
            />
            <Typography preset="railNote" as="span">
              {signature.note}
            </Typography>
          </a>
          <button
            type="button"
            className={RAIL_TOGGLE}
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
            <span
              className="font-serif text-[20px] leading-[0.7] italic [transform:translateY(-1px)]"
              aria-hidden="true"
            >
              {railExpanded ? "›" : "‹"}
            </span>
          </button>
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
                  href={`#${item.id}`}
                  className={`${RAIL_NAV_LINK} ${!topbar && activeId === item.id ? LABEL_CURRENT : LABEL_HOVER}`}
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
            <div className={RAIL_LABEL}>
              <Typography preset="railHeading" as="span" aria-hidden="true">
                Elsewhere
              </Typography>
            </div>
            {aboutLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={RAIL_ELSEWHERE_LINK}
              >
                <Typography preset="elsewhereLink" as="span">
                  {link.label}
                </Typography>
                <span className={EXT_ICON} aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Rail foot: toggle + Milan time as one unit, so a low
            viewport can pin it while the rail scrolls (review87). */}
        <div className={RAIL_FOOT}>
          {/* Real control in secondary ink (review90 V01/V02):
              no accent-ink tag, no fade over the Instagram link.
              Hidden unless the rail overflows; gone at its end. */}
          <button
            type="button"
            className={`${RAIL_CUE} ${railAtEnd ? "hidden" : "hidden rail-438:js:inline-flex"}`}
            aria-label="Show more in sidebar"
            onClick={showRailEnd}
          >
            <span
              className="rail-438:border-0 rail-438:border-t rail-438:border-dotted rail-438:border-border-subtle rail-438:pt-4"
              aria-hidden="true"
            >
              More ↓
            </span>
          </button>
          <ThemeToggle
            theme={theme}
            onToggleTheme={onToggleTheme}
            placement="rail"
          />
          <MilanTime className={RAIL_TIME} />
        </div>
      </aside>

      <header className={BAR}>
        <nav className={BAR_NAV} aria-label="Sections">
          {/* No Home in the top bar (round-3 review): the hero is the
              top of the page and the bar's five labels stay >=13px
              even at 320px. */}
          {navItems
            .filter((item) => item.id !== "home")
            .map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${BAR_LINK} ${topbar && activeId === item.id ? LABEL_CURRENT : "text-text-secondary"}`}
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
      </header>
    </>
  );
}
