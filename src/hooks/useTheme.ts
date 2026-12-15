import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    try {
      const t = localStorage.getItem("leo-theme");
      if (t === "dark" || t === "light") setThemeState(t);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const m = document.querySelector('meta[name="color-scheme"]');
    if (m) m.setAttribute("content", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("leo-theme", next);
      } catch {}
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
