import { useCallback, useEffect, useRef, useState } from "react";
import { RAIL_STORAGE_KEY } from "@leobo96/design-system";

export type Theme = "light" | "dark";

const STORAGE_KEY = "leo-theme";

/** Browser chrome follows the page surface (Carta / Carbone). */
const THEME_COLOR: Record<Theme, string> = {
  /* oxlint-disable site/leo-no-hex-color-literal */
  light: "#EDE6DA",
  dark: "#2D292E",
  /* oxlint-enable site/leo-no-hex-color-literal */
};

/**
 * Theme state. Light is always the default — never prefers-color-scheme.
 * The choice persists in localStorage; an inline script in <head> applies
 * the stored theme before first paint, so there is no flash. This hook only
 * syncs the React state with what the script already applied.
 */
export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
    }
  }, []);

  const synced = useRef(false);
  useEffect(() => {
    // First run: the boot script already applied the stored theme
    // before paint, and the server HTML is the light default.
    // Re-applying the initial 'light' state here would flash light
    // for stored-dark visitors and persist a default never chosen.
    if (!synced.current) {
      synced.current = true;
      return;
    }
    document.documentElement.setAttribute("data-theme", theme);
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute("content", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", THEME_COLOR[theme]);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage unavailable (private mode): the theme still applies.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  return { theme, toggleTheme };
}

/**
 * Inline <head> script (string form, rendered by the root route). Runs
 * before the body is parsed: marks the document as JS-enabled (the theme
 * toggle and the mobile menu are JS controls and stay hidden without it)
 * and applies the stored theme and rail state before first paint.
 */
export const THEME_BOOT_SCRIPT = `(function(){try{document.documentElement.classList.add('js');if(location.hash)document.documentElement.classList.add('anchor-load');var t=localStorage.getItem('${STORAGE_KEY}');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute('content',t);var c=document.querySelector('meta[name="theme-color"]');if(c)c.setAttribute('content',t==='dark'?'${THEME_COLOR.dark}':'${THEME_COLOR.light}');}if(localStorage.getItem('${RAIL_STORAGE_KEY}')==='collapsed')document.documentElement.setAttribute('data-rail','collapsed');if(localStorage.getItem('cookie-consent'))document.documentElement.setAttribute('data-consent','set');}catch(e){}})();`;
