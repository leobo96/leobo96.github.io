import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "leo-rail";

/**
 * Marginalia rail collapse state (desktop). Expanded is the default —
 * without JS the rail is fully visible and no toggle renders. The choice
 * persists in localStorage like the theme; the inline <head> boot script
 * applies a stored collapse before first paint (data-rail on <html>), and
 * this hook only syncs React state with what the script already applied.
 */
export function useRail(): { railExpanded: boolean; toggleRail: () => void } {
  const [railExpanded, setRailExpanded] = useState(true);
  const hydratedRef = useRef(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (stored === "collapsed") {
      setRailExpanded(false);
    }
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    document.documentElement.setAttribute(
      "data-rail",
      railExpanded ? "expanded" : "collapsed",
    );
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        railExpanded ? "expanded" : "collapsed",
      );
    } catch {
      // Storage unavailable (private mode): the state still applies.
    }
  }, [railExpanded]);

  const toggleRail = useCallback(() => {
    setRailExpanded((e) => !e);
  }, []);

  return { railExpanded, toggleRail };
}
