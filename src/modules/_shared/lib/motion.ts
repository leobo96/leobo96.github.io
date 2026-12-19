/* Motion primitives for the site. Durations and easing mirror the DESIGN.md
   motion scale (duration-hover/ledger/rail/reveal/entrance/rule, ease-out);
   they are named constants because the site lint rule bans literal durations
   in motion transition objects and `duration-*` classes. The hero stagger
   matches --animation-delay-step-1 (40ms) so each child enters one beat apart.
*/

import { useEffect, useRef, useState } from "react";

export const MOTION_DURATION = {
  hover: 0.15,
  ledger: 0.18,
  rail: 0.28,
  reveal: 0.45,
  entrance: 0.5,
  rule: 0.5,
} as const;

export const MOTION_EASE = {
  out: [0.23, 1, 0.32, 1] as const,
} as const;

export const HERO_STAGGER_CHILDREN = 0.04;

export const heroContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: HERO_STAGGER_CHILDREN },
  },
};

export const heroChild = {
  hidden: { opacity: 0.4, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.entrance,
      ease: MOTION_EASE.out,
    },
  },
};

export const revealRow = {
  hidden: { opacity: 0.6, y: 4 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.reveal,
      ease: MOTION_EASE.out,
    },
  },
};

/* All motion stops under prefers-reduced-motion and in print (R-reduced-motion).
   Evaluated at render so the first client paint already honours it; during
   prerender there is no window and output is static. */
export function motionReduced(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce), print").matches
  );
}

/* Reveal the row once it scrolls into view, once (450ms, ease-out). Visible
   by default on the server and under reduced motion. */
export function useReveal() {
  const [visible, setVisible] = useState(() => motionReduced());
  const ref = useRef<HTMLLIElement | null>(null);
  useEffect(() => {
    if (visible || motionReduced()) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);
  return { ref, visible };
}
