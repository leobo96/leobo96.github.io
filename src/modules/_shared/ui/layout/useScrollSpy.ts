// Scroll-spy hook: tracks which navigation item is in view based on
// intersection with its heading element. Used by SiteLayout to drive the
// rail's aria-current state.
// All motion stops under prefers-reduced-motion: the anchor never jumps
// out from under the user's finger.
import { useCallback, useEffect, useRef, useState } from "react";
import type { NavId } from "./types";
import { useContent } from "./useContent";

/**
 * Scroll-spy for a navigation menu keyed to page section headings.
 *
 * Returns the currently-active nav id and a handler to scroll to a section
 * with a lock (debounce) so fast gestures don't skip sections.
 */
export function useScrollSpy(): {
  activeId: NavId;
  handleNavigate: (id: NavId) => void;
} {
  const { NAV_ITEMS } = useContent();
  const [activeId, setActiveId] = useState<NavId>("home");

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

  return { activeId, handleNavigate };
}
