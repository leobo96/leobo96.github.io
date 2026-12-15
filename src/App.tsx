import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MobileBar, Rail } from "./components/Layout";
import { Letture } from "./components/Letture";
import { Notes } from "./components/Notes";
import { Projects } from "./components/Projects";
import { Stack } from "./components/Stack";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [collapsed, setCollapsed] = useState(false);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    try {
      const t = localStorage.getItem("leo-theme");
      if (t === "dark" || t === "light") setTheme(t);
      const r = localStorage.getItem("leo-rail");
      if (r === "collapsed" || r === "expanded")
        setCollapsed(r === "collapsed");
    } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      try {
        localStorage.setItem("leo-theme", next);
      } catch {}
      return next;
    });
  }, []);

  const toggleRail = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("leo-rail", next ? "collapsed" : "expanded");
      } catch {}
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const m = document.querySelector('meta[name="color-scheme"]');
    if (m) m.setAttribute("content", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-rail",
      collapsed ? "collapsed" : "expanded",
    );
  }, [collapsed]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener("change", onChange);
    setNarrow(mq.matches);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="max-w-[var(--space-page-max)] mx-auto p-[var(--space-section-y)_var(--space-container-padding)]">
      <a
        className="absolute left-[-9999px] top-auto w-[1px] h-[1px] overflow-hidden"
        href="#main"
      >
        Skip to content
      </a>

      {/* Desktop: sidebar rail on right */}
      {!narrow && (
        <div
          className="grid gap-0"
          style={{
            gridTemplateColumns: `1fr ${collapsed ? "var(--space-rail-width-collapsed)" : "var(--space-rail-width)"}`,
          }}
        >
          <main
            id="main"
            className={
              narrow ? "max-w-none" : "max-w-[var(--space-content-max)]"
            }
          >
            <Hero />
            <About />
            <Projects />
            <Notes />
            <Stack />
            <Letture />
          </main>
          <Rail
            collapsed={collapsed}
            onCollapseToggle={toggleRail}
            theme={theme}
            onThemeToggle={toggleTheme}
          />
        </div>
      )}

      {/* Mobile: top nav bar + full-width main */}
      {narrow && (
        <>
          <MobileBar theme={theme} onThemeToggle={toggleTheme} />
          <main
            id="main"
            className={
              narrow ? "max-w-none" : "max-w-[var(--space-content-max)]"
            }
          >
            <Hero />
            <About />
            <Projects />
            <Notes />
            <Stack />
            <Letture />
          </main>
        </>
      )}

      <Footer />
    </div>
  );
}
