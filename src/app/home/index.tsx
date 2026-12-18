import { useCallback, useEffect, useRef, useState } from "react";
import { cx } from "tailwind-variants/lite";
import { Identity } from "#/modules/identity/About";
import { Notes } from "#/modules/notes/Notes";
import { Colophon } from "#/modules/colophon/Footer";
import { Frontispiece } from "#/modules/frontispiece/Frontispiece";
import { Reading } from "#/modules/reading/Reading";
import { Navigation } from "#/modules/navigation/Navigation";
import { Projects } from "#/modules/projects/Projects";
import { Tools } from "#/modules/tools/Tools";
import { typeRole } from "@leobo96/design-system/src/components/Typography";
import type { NavId } from "#/modules/_shared/lib/content/model";
import { useContent } from "#/modules/_shared/lib/content/useContent";
import { useRail } from "#/modules/rail/useRail";
import { useTheme } from "#/modules/_shared/lib/theme/theme";

export default Home;

/**
 * Page container: owns the theme, the scroll-spy active section and the
 * section order. Presentational sections receive no props (static content).
 */

const PAGE_GRID =
  "mx-auto grid max-w-size-page-max grid-cols-page justify-center gap-page-gap px-28 max-rail:block max-rail:max-w-size-page-bar-max max-phone:max-w-size-page-phone-max max-phone:px-20 rail-compact:px-24 print:block";
const PAGE_GRID_TRANSITION = "transition-grid-columns duration-rail ease-out";

function Home() {
  const { NAV_ITEMS, ABOUT, SIGNATURE, PROJECT_GROUPS, NOTES, NOTES_INTRO } =
    useContent();
  const { theme, toggleTheme } = useTheme();
  const { railExpanded, toggleRail } = useRail();
  const [activeId, setActiveId] = useState<NavId>("home");
  const [topbar, setTopbar] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const sync = () => setTopbar(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const lockRef = useRef<{
    id: NavId;
    targetY: number;
    lastY: number;
    direction: number;
  } | null>(null);
  const lockTimerRef = useRef<number | undefined>(undefined);

  const computeActive = useCallback(() => {
    if (lockRef.current) return;
    if (window.scrollY < 40) {
      setActiveId("home");
      return;
    }
    const lettureHeading = document.getElementById("letture-heading");
    if (
      lettureHeading &&
      (lettureHeading.getBoundingClientRect().top <=
        Math.min(320, window.innerHeight * 0.4) ||
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2)
    ) {
      setActiveId("letture");
      return;
    }
    const band = window.matchMedia("(max-width: 1024px)").matches ? 96 : 128;
    let current: NavId = "home";
    for (const { id } of NAV_ITEMS) {
      const heading = document.getElementById(
        id === "home" ? "home-heading" : `${id}-heading`,
      );
      if (heading && heading.getBoundingClientRect().top <= band) current = id;
    }
    setActiveId(current);
  }, [NAV_ITEMS]);

  const releaseLock = useCallback(() => {
    if (!lockRef.current) return;
    lockRef.current = null;
    window.clearTimeout(lockTimerRef.current);
    computeActive();
  }, [computeActive]);

  const armLockSettle = useCallback(
    (delay: number) => {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(releaseLock, delay);
    },
    [releaseLock],
  );

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const onGesture = () => {
      if (!lockRef.current) return;
      lockRef.current = null;
      window.clearTimeout(lockTimerRef.current);
    };
    window.addEventListener("wheel", onGesture, { passive: true });
    window.addEventListener("touchstart", onGesture, { passive: true });
    window.addEventListener("touchmove", onGesture, { passive: true });
    window.addEventListener("pointerdown", onGesture, { passive: true });
    window.addEventListener("keydown", onGesture);

    let raf = 0;
    const onScroll = () => {
      const lock = lockRef.current;
      if (lock) {
        const y = window.scrollY;
        const delta = y - lock.lastY;
        lock.lastY = y;
        const maxY = document.documentElement.scrollHeight - window.innerHeight;
        const jumped = Math.abs(delta) > window.innerHeight;
        const overshot =
          lock.direction > 0
            ? y > lock.targetY + 48
            : lock.direction < 0
              ? y < lock.targetY - 48
              : Math.abs(y - lock.targetY) > 48;
        const atFootAway = y >= maxY - 2 && lock.targetY < maxY - 48;
        const atTopAway = y < 40 && lock.targetY > 48;
        if (jumped || overshot || atFootAway || atTopAway) {
          releaseLock();
        } else {
          armLockSettle(200);
        }
      }
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(computeActive);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", releaseLock);
    computeActive();
    const settle = () => computeActive();
    window.addEventListener("load", settle);
    const onHashChange = () => {
      if (
        lockRef.current &&
        window.location.hash !== `#${lockRef.current.id}`
      ) {
        releaseLock();
      } else {
        computeActive();
      }
    };
    window.addEventListener("hashchange", onHashChange);
    document.fonts?.ready.then(settle).catch(() => {});
    const restoreSmooth = window.setTimeout(
      () => document.documentElement.classList.remove("anchor-load"),
      1200,
    );

    const observer = new IntersectionObserver(() => computeActive(), {
      rootMargin: "-96px 0px -85% 0px",
      threshold: 0,
    });
    for (const el of elements) observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(lockTimerRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", releaseLock);
      window.removeEventListener("load", settle);
      window.clearTimeout(restoreSmooth);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("wheel", onGesture);
      window.removeEventListener("touchstart", onGesture);
      window.removeEventListener("touchmove", onGesture);
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
    };
  }, [computeActive, releaseLock, armLockSettle, NAV_ITEMS]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.location.hash) return;
    const rows = [
      ...document.querySelectorAll(".entry, .stack-item, .book-row"),
    ];
    const below = rows.filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    if (below.length === 0) return;
    for (const el of below) el.classList.add("reveal");
    const revealAll = () => {
      for (const el of below) el.classList.add("revealed");
      observer.disconnect();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" },
    );
    for (const el of below) observer.observe(el);
    const fallback = window.setTimeout(revealAll, 2000);
    window.addEventListener("hashchange", revealAll);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      window.removeEventListener("hashchange", revealAll);
    };
  }, []);

  const handleNavigate = useCallback(
    (id: NavId) => {
      document.documentElement.classList.remove("anchor-load");
      const section = document.getElementById(id);
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const margin = section
        ? parseFloat(getComputedStyle(section).scrollMarginTop) || 0
        : 0;
      const targetY = section
        ? Math.min(
            Math.max(
              window.scrollY + section.getBoundingClientRect().top - margin,
              0,
            ),
            Math.max(maxY, 0),
          )
        : window.scrollY;
      lockRef.current = {
        id,
        targetY,
        lastY: window.scrollY,
        direction: Math.sign(targetY - window.scrollY),
      };
      armLockSettle(1200);
      setActiveId(id);
    },
    [armLockSettle],
  );

  return (
    <>
      <a
        /* layout-look-exception: skip-link */
        className={cx(
          "absolute h-size-1 w-size-1 overflow-hidden clip-hidden print:hidden! focus:relative focus:mt-8 focus:ml-page-margin focus:flex focus:h-auto focus:min-h-size-44 focus:w-size-content-max focus:items-center focus:overflow-visible focus:rounded-none focus:border-0 focus:border-b focus:border-dotted focus:border-border-subtle focus:bg-surface-page focus:px-8 focus:outline-offset-focus focus:clip-none focus:max-rail:mx-auto focus:max-rail:w-size-content-inset focus:max-phone:w-size-content-inset-phone",
          typeRole("skipLink"),
        )}
        href="#main"
      >
        Skip to main content
      </a>
      {/* layout-look-exception: page-grid-transition */}
      <div className={cx(PAGE_GRID, PAGE_GRID_TRANSITION)}>
        <Navigation
          activeId={activeId}
          topbar={topbar}
          theme={theme}
          railExpanded={railExpanded}
          onToggleTheme={toggleTheme}
          onToggleRail={toggleRail}
          onNavigate={handleNavigate}
          navItems={NAV_ITEMS}
          aboutLinks={ABOUT.links}
          signature={SIGNATURE}
        />
        <main
          id="main"
          tabIndex={-1}
          className="col-start-1 min-w-size-0 pb-16 max-rail:mx-auto max-rail:max-w-size-content-max"
        >
          <Frontispiece />
          <Identity />
          <Projects id="projects" heading="Projects" groups={PROJECT_GROUPS} />
          <Notes
            id="notes"
            heading="Notes"
            intro={NOTES_INTRO}
            entries={NOTES}
            compact
            rhythm="notes"
          />
          <Tools />
          <Reading />
        </main>
      </div>
      <Colophon />
    </>
  );
}
