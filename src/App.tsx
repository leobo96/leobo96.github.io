import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink } from "./components/ExternalLink";
import { ExtIcon } from "./components/ExtIcon";
import { Box, Grid, type LayoutProps } from "./components/layout/index";
import { MilanTime } from "./components/MilanTime";
import { SignatureRule } from "./components/SignatureRule";
import { SiteHeader } from "./components/SiteHeader";
import { Typography } from "./components/Typography";
import type { NavId } from "./hooks/useContent";
import { useContent } from "./hooks/useContent";
import { useRail } from "./rail";
import { About } from "./sections/About";
import { EntrySection } from "./sections/Entries";
import { Hero } from "./sections/Hero";
import { Letture } from "./sections/Letture";
import { Stack } from "./sections/Stack";
import { useTheme } from "./theme";

export default Home;

/**
 * Page container: owns the theme, the scroll-spy active section and the
 * section order. Presentational sections receive no props (static content).
 */
/* Visually hidden until focus; then an in-flow strip whose box is the reading column
   itself (same left edge and measure as main, in both rail states), so the focus
   ring frames the column it skips to. Under the top bar it centres at the column width. */
const SKIP_LINK_LAYOUT: LayoutProps = {
  position: { base: "absolute", focus: "relative" },
  h: { base: 1, focus: "auto" },
  w: {
    base: 1,
    focus: "content-max",
    "focus:max-rail": "content-inset",
    "focus:max-phone": "content-inset-phone",
  },
  mt: { focus: 8 },
  display: { focus: "flex", print: "none!" },
  minH: { focus: 44 },
  align: { focus: "center" },
  px: { focus: 8 },
  ml: { focus: "page-margin" },
  mx: { "focus:max-rail": "auto" },
};
const SKIP_LINK_LOOK =
  "overflow-hidden clip-hidden focus:overflow-visible focus:rounded-none focus:border-0 focus:border-b focus:border-dotted focus:border-border-subtle focus:bg-surface-page focus:outline-offset-focus focus:clip-none";

/* The page and the footer's inner row share one grid: reading column plus rail. */
const PAGE_GRID: LayoutProps = {
  mx: "auto",
  maxW: {
    base: "page-max",
    "max-rail": "page-bar-max",
    "max-phone": "page-phone-max",
  },
  columns: "page",
  justify: "center",
  gap: "page-gap",
  px: { base: 28, "rail-compact": 24, "max-phone": 20 },
  display: { "max-rail": "block", print: "block" },
};

function Home() {
  const {
    NAV_ITEMS,
    ABOUT,
    SIGNATURE,
    FOOTER,
    PROJECT_GROUPS,
    NOTES,
    NOTES_INTRO,
  } = useContent();
  const { theme, toggleTheme } = useTheme();
  const { railExpanded, toggleRail } = useRail();
  const [activeId, setActiveId] = useState<NavId>("home");
  // Top-bar layout (<=1024px) vs rail layout: aria-current belongs
  // only to the visible nav (round-3 review).
  const [topbar, setTopbar] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const sync = () => setTopbar(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  // Nav-click lock (V-001): holds the clicked item only while the
  // anchor scroll is travelling to it. It must never outlive that
  // travel — the previous boolean lock survived a jump to the page
  // foot (scrollbar drag, End, programmatic scroll: no wheel /
  // touchmove / keydown), leaving Stack marked stale over Letture.
  const lockRef = useRef<{
    id: NavId;
    targetY: number;
    lastY: number;
    direction: number;
  } | null>(null);
  const lockTimerRef = useRef<number | undefined>(undefined);

  // Scroll-spy, heading-based band (round-3 review): a section
  // becomes current only when its own heading crosses a shallow band
  // under the top edge (128px rail layout, 96px under the top bar) —
  // never anticipated at mid-viewport, where the previous 45% line
  // marked a section whose heading was still far below the fold
  // line. Anchor landings put the heading inside the band in every
  // layout (review87: ~80px desktop, ~88px tablet, ~84px phone via
  // per-section scroll-margin), so a fragment load, a nav click and
  // the first manual gesture all agree on the current item — the
  // mobile fragment previously landed at 121-125px, outside the
  // 96px band, and marked the previous section. Home's heading is the h1; at the very top Home is current,
  // and at the page foot Letture is current once its heading is in
  // view (its short section may never reach the band). In the rail
  // layout Letture is deliberately unmarked (outside the sidebar by
  // decision; SiteHeader applies aria-current only to the visible
  // nav, so no orphan current state remains). A click stays on the
  // clicked item only while the anchor scroll travels to it; the
  // lock gates both the observer and scroll paths and releases on
  // the first manual gesture (wheel / touch / pointer / key), on a
  // jump or overshoot past the target, at the page foot/top away
  // from the target, and once the scroll settles (V-001).
  const computeActive = useCallback(() => {
    if (lockRef.current) return;
    if (window.scrollY < 40) {
      setActiveId("home");
      return;
    }
    const lettureHeading = document.getElementById("letture-heading");
    // Letture takes over once its heading is in the upper part of
    // the viewport (review-90): the short last section may never
    // reach the band, and until then Stack stayed marked while
    // Letture filled the screen. Desktop then shows no current
    // item (Letture is outside the rail by decision); the top bar
    // marks Letture. The page-foot case is subsumed.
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
  }, []);

  // Release + recompute from the real position: after a manual
  // takeover, a jump, or the anchor scroll settling, the marked
  // item is whatever is actually on screen (V-001).
  const releaseLock = useCallback(() => {
    if (!lockRef.current) return;
    lockRef.current = null;
    window.clearTimeout(lockTimerRef.current);
    computeActive();
  }, [computeActive]);

  // Settle failsafe: re-armed by every scroll frame of the anchor
  // travel, so it fires only once movement stops (or never starts,
  // when the clicked section is already in place). The lock can
  // therefore never go stale at rest.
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

    // Manual takeover: wheel, touch (grabbing the page stops the
    // anchor travel), pointer (scrollbar drag, mouse grab), key.
    // A nav click's own pointer/touch start fires before the click
    // sets the lock, so it cannot release the lock it creates.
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
        // Jump: more than a viewport in one frame cannot be the
        // smooth anchor travel. Overshoot: travelled materially
        // past the target (scrollbar drag in small steps). Foot /
        // top: reached an end the click was not aiming at. Any of
        // these means the position is no longer the click's.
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
    // Fragment load (review87): recompute once fonts/load settle
    // (a desktop #letture load otherwise stayed marked Stack),
    // then restore smooth scrolling for nav clicks. The click
    // lock still gates hashchange from a nav click.
    const settle = () => computeActive();
    window.addEventListener("load", settle);
    // A hashchange to the locked section is the nav click itself;
    // any other hash (back/forward, edited fragment) is a jump
    // away from the click and releases the lock (V-001).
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
  }, [computeActive, releaseLock, armLockSettle]);

  // Hairline scroll reveal, once only — visible by default
  // (adversarial review 12 Dec 2026: at rest in dark, below-fold rows
  // sat invisible). JS hides only rows strictly below the viewport;
  // rows in or above it are never touched. Fallbacks: an anchor in
  // the URL (load or hashchange) reveals everything immediately, and
  // a timeout reveals whatever is left, so no row can stay hidden if
  // the observer never fires. Without JS or under reduced motion,
  // every row is simply present.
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
    below.forEach((el) => el.classList.add("reveal"));
    const revealAll = () => {
      below.forEach((el) => el.classList.add("revealed"));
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
      // Reveals just before entering, at any visible fraction —
      // the dimmed state is a settle, never a wait (review-90).
      { threshold: 0, rootMargin: "0px 0px 12% 0px" },
    );
    below.forEach((el) => observer.observe(el));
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
      // Landing position of the anchor travel (section top less
      // its scroll-margin, clamped to the scrollable range): the
      // reference the lock releases against on jump/overshoot/foot.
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
      // If the travel never starts (already there), the lock still
      // expires and recomputes instead of going stale (V-001).
      armLockSettle(1200);
      setActiveId(id);
    },
    [armLockSettle],
  );

  return (
    <>
      <Typography
        as="a"
        preset="skipLink"
        {...SKIP_LINK_LAYOUT}
        className={SKIP_LINK_LOOK}
        href="#main"
      >
        Skip to main content
      </Typography>
      <Grid
        {...PAGE_GRID}
        className="transition-grid-columns duration-rail ease-out"
      >
        <SiteHeader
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
        {/* tabIndex -1 (review94): the skip link actually moves
            focus here, not just the scroll position. */}
        <Box
          as="main"
          id="main"
          tabIndex={-1}
          col="start"
          minW={0}
          pb={16}
          mx={{ "max-rail": "auto" }}
          maxW={{ "max-rail": "content-max" }}
        >
          <Hero />
          <About />
          <EntrySection
            id="projects"
            heading="Projects"
            groups={PROJECT_GROUPS}
          />
          <EntrySection
            id="notes"
            heading="Notes"
            intro={NOTES_INTRO}
            entries={NOTES}
            compact
            layout={{
              scrollMt: { base: 24, "max-rail": 32, "max-phone": 40 },
              py: { base: 56, "max-phone": 44 },
            }}
          />
          <Stack />
          <Letture />
        </Box>
      </Grid>
      <Typography
        as="footer"
        preset="footerText"
        position="relative"
        py={16}
        pt={{ "max-rail": 28 }}
        pb={{ "max-rail": 32 }}
        className="z-footer border-t border-border-subtle bg-surface-page max-rail:border-border-on-dark max-rail:bg-surface-dark max-rail:**:focus-visible:outline-focus-ring-on-dark rail:dark:border-border-on-dark-strong rail:dark:bg-surface-dark print:bg-transparent"
      >
        {/* Aligned to the reading column, not centred. Desktop
            (review-90): hairline + colophon on the page surface —
            no slab, no signature fragment, contacts stay in the
            rail's Elsewhere. At <=1024px the slab returns with the
            full LB signature (same stacked form as everywhere)
            above the contacts. Sits above the fixed rail, whose
            height reserves this footer (z-60). */}
        <Grid {...PAGE_GRID}>
          <Box col="start" minW={0}>
            <Typography
              as="p"
              preset="flow"
              display={{ base: "flex", rail: "none", print: "flex" }}
              direction="col"
              align="start"
              mb={12}
              aria-hidden="true"
            >
              <Typography as="span" preset="footerSignatureMark">
                {SIGNATURE.mark}
              </Typography>
              <SignatureRule mt={8} />
              <Typography as="span" preset="footerSignatureNote" mt={4}>
                {SIGNATURE.note}
              </Typography>
            </Typography>
            <Typography
              as="nav"
              preset="footerNav"
              display={{ base: "none", "max-rail": "flex", print: "flex" }}
              wrap="wrap"
              gapX={{ base: 28, "max-phone": 16 }}
              gapY={4}
              aria-label="Elsewhere"
            >
              {ABOUT.links.map((link) => (
                <ExternalLink
                  key={link.href}
                  preset="footerLink"
                  display="inline-flex"
                  minH={44}
                  align="center"
                  href={link.href}
                >
                  {link.label}
                  <ExtIcon />
                </ExternalLink>
              ))}
            </Typography>
            <Typography as="p" preset="footerColophon" mt={{ "max-rail": 8 }}>
              {FOOTER.colophon}{" "}
              <MilanTime preset="clockFooter" display={{ rail: "none" }} />
            </Typography>
          </Box>
        </Grid>
      </Typography>
    </>
  );
}
