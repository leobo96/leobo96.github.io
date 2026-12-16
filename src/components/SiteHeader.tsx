import { useEffect, useRef, useState } from "react";
import { Typography } from "../components/Typography";
import type { NavId } from "../content";
import type { Theme } from "../theme";
import { MilanTime } from "./MilanTime";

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

function ThemeToggle({
  theme,
  onToggleTheme,
}: {
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const dark = theme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={
        dark ? "Dark theme — switch to light" : "Light theme — switch to dark"
      }
      onClick={onToggleTheme}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-knob" aria-hidden="true" />
      </span>
      <span className="theme-toggle-label" aria-hidden="true">
        <Typography size="tiny" colorScheme="secondary" as="span">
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
      .querySelector<HTMLElement>(".rail-block a:last-child")
      ?.focus({ preventScroll: true });
  };
  return (
    <>
      {/* Labelled complementary landmark (review85 V06): the
          folded rail still announces what it is, and the body
          below is inert + aria-hidden while folded — display:none
          alone left the state implicit for AT. */}
      <aside
        className="rail"
        aria-label="Sidebar"
        ref={railRef}
        onScroll={syncRailEnd}
      >
        <div className="rail-head">
          <a
            className="rail-mark"
            href="#home"
            onClick={() => onNavigate("home")}
          >
            <Typography
              preset="markSm"
              weight="bold"
              colorScheme="primary"
              as="span"
            >
              {signature.mark}
            </Typography>
            <span
              className="signature-rule rail-signature-rule"
              aria-hidden="true"
            />
            <Typography preset="markSm" colorScheme="secondary" as="span">
              {signature.note}
            </Typography>
          </a>
          <button
            type="button"
            className="rail-toggle"
            aria-expanded={railExpanded}
            aria-controls="rail-body"
            // One wording everywhere (review94): visible label,
            // accessible name and tooltip all say Fold/Open rail —
            // no Collapse/Expand/sidebar synonyms, and the visible
            // text stays inside the accessible name.
            aria-label={railExpanded ? "Fold rail" : "Open rail"}
            title={railExpanded ? "Fold rail" : "Open rail"}
            onClick={onToggleRail}
          >
            {/* Context in the label itself (review-90): "Fold rail"
                expanded; the 64px strip keeps the short "Open". */}
            <span className="rail-toggle-label" aria-hidden="true">
              <Typography size="tiny" colorScheme="secondary" as="span">
                {railExpanded ? "Fold rail" : "Open"}
              </Typography>
            </span>
            <span className="rail-toggle-chevron" aria-hidden="true">
              {railExpanded ? "›" : "‹"}
            </span>
          </button>
        </div>

        <div
          className="rail-body"
          id="rail-body"
          inert={!railExpanded}
          aria-hidden={!railExpanded || undefined}
        >
          <nav className="site-nav" aria-label="Sections">
            {navItems
              .filter((item) => item.id !== "letture")
              .map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={
                    !topbar && activeId === item.id ? "true" : undefined
                  }
                  onClick={() => onNavigate(item.id)}
                >
                  {/* Label span (review91 V01): the >=44px hit box grows
                  by compensated padding; hover/current underlines
                  stay on the text, never across the padding. */}
                  <Typography size="navLink" colorScheme="primary" as="span">
                    {item.label}
                  </Typography>
                </a>
              ))}
          </nav>

          <div className="rail-block">
            <Typography
              preset="section"
              weight="bold"
              colorScheme="accent"
              as="span"
              aria-hidden="true"
            >
              Elsewhere
            </Typography>
            {aboutLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Typography size="navLink" colorScheme="secondary" as="span">
                  {link.label}
                </Typography>
                <span className="ext-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Rail foot: toggle + Milan time as one unit, so a low
            viewport can pin it while the rail scrolls (review87). */}
        <div className="rail-foot">
          {/* Real control in secondary ink (review90 V01/V02):
              no accent-ink tag, no fade over the Instagram link.
              Hidden unless the rail overflows; gone at its end. */}
          <button
            type="button"
            className={`rail-more-cue${railAtEnd ? " rail-more-cue-done" : ""}`}
            aria-label="Show more in sidebar"
            onClick={showRailEnd}
          >
            <span className="rail-more-cue-label" aria-hidden="true">
              More ↓
            </span>
          </button>
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <MilanTime className="rail-time" />
        </div>
      </aside>

      <header className="mobile-bar">
        <nav className="mobile-nav" aria-label="Sections">
          {/* No Home in the top bar (round-3 review): the hero is the
              top of the page and the bar's five labels stay >=13px
              even at 320px. */}
          {navItems
            .filter((item) => item.id !== "home")
            .map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={
                  topbar && activeId === item.id ? "true" : undefined
                }
                onClick={() => onNavigate(item.id)}
              >
                <Typography size="navLink" colorScheme="primary" as="span">
                  {item.label}
                </Typography>
              </a>
            ))}
        </nav>
        <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
      </header>
    </>
  );
}
