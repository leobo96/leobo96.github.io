import { useState, useEffect, useCallback } from "react";
import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MobileBar, DesktopTopBar } from "./components/Layout";
import { Letture } from "./components/Letture";
import { Notes } from "./components/Notes";
import { Projects } from "./components/Projects";
import { Stack } from "./components/Stack";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    try {
      const t = localStorage.getItem("leo-theme");
      if (t === "dark" || t === "light") {
        setTheme(t);
      }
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

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const m = document.querySelector('meta[name="color-scheme"]');
    if (m) m.setAttribute("content", theme);
  }, [theme]);

  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <DesktopTopBar theme={theme} onThemeToggle={toggleTheme} />
      <MobileBar theme={theme} onThemeToggle={toggleTheme} />
      <main id="main">
        <Hero theme={theme} />
        <About />
        <Projects />
        <Notes />
        <Stack />
        <Letture />
      </main>
      <Footer />
    </div>
  );
}
