import { useEffect, useState } from "react";
import { ExternalLink } from "./ExternalLink";

const NAV_LINKS = [
  { href: "#home", label: "Home", num: "01", icon: "home" },
  { href: "#about", label: "About", num: "02", icon: "about" },
  { href: "#projects", label: "Projects", num: "03", icon: "projects" },
  { href: "#notes", label: "Notes", num: "04", icon: "notes" },
  { href: "#stack", label: "Stack", num: "05", icon: "stack" },
  { href: "#letture", label: "Letture", num: "06", icon: "letture" },
];

const EXTERNAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/leonardobonaventura/",
    label: "LinkedIn",
  },
  { href: "https://github.com/leobo96", label: "GitHub" },
  { href: "https://www.instagram.com/leobo96/", label: "Instagram @leobo96" },
];

const navIcons: Record<string, React.ReactElement> = {
  home: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
    >
      <path d="M4 20V10a8 8 0 0 1 16 0v10M2.5 20h19" />
    </svg>
  ),
  about: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c1.4-3.2 4-4.8 7-4.8s5.6 1.6 7 4.8" />
    </svg>
  ),
  projects: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
    >
      <path d="M6 3.5h9L19 7v13.5H6z" />
      <path d="M14.5 3.5V7.5H19M9 12h6M9 15.5h6" />
    </svg>
  ),
  notes: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  stack: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
    >
      <path d="m12 3.5 8.5 4.5L12 12.5 3.5 8z" />
      <path d="m4.5 12.5 7.5 4 7.5-4M4.5 16.5l7.5 4 7.5-4" />
    </svg>
  ),
  letture: (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable={false}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    </svg>
  ),
};

export function Rail({
  collapsed,
  onCollapseToggle,
  theme,
  onThemeToggle,
}: {
  collapsed: boolean;
  onCollapseToggle: () => void;
  theme: string;
  onThemeToggle: () => void;
}) {
  const [time, setTime] = useState<string>("--:--");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("it-IT", {
          timeZone: "Europe/Rome",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    };
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <aside className="rail" data-collapsed={collapsed}>
      <div className="rail-head">
        <a className="rail-mark" href="#home">
          LB
          <span
            className="signature-rule rail-signature-rule"
            aria-hidden="true"
          ></span>
          <span className="rail-mark-note">notes, late</span>
        </a>
        <button
          type="button"
          className="rail-toggle"
          aria-expanded={!collapsed}
          aria-controls="rail-body"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onCollapseToggle}
        >
          <span className="rail-toggle-label" aria-hidden="true">
            {collapsed ? "Open rail" : "Fold rail"}
          </span>
          <span className="rail-toggle-chevron" aria-hidden="true">
            {collapsed ? "→" : "←"}
          </span>
        </button>
      </div>
      <div className="rail-body" id="rail-body">
        <nav className="site-nav" aria-label="Sections">
          {NAV_LINKS.map((link) => {
            const isActive =
              typeof window !== "undefined" && window.location.hash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={[
                  "nav-link",
                  isActive ? "nav-link-active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span className="nav-num" aria-hidden="true">
                  {link.num}
                </span>
                {link.label}
              </a>
            );
          })}
        </nav>
        <div className="rail-block elsewhere-block">
          <p className="rail-label elsewhere-label">Elsewhere</p>
          {EXTERNAL_LINKS.map((l) => (
            <ExternalLink key={l.href} href={l.href} className="elsewhere-link">
              {l.label}
            </ExternalLink>
          ))}
        </div>
        <button
          type="button"
          className="theme-toggle"
          role="switch"
          aria-checked={theme === "dark"}
          aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
          onClick={onThemeToggle}
        >
          <span className="theme-toggle-track" aria-hidden="true">
            <span className="theme-toggle-knob" aria-hidden="true"></span>
          </span>
          <span className="theme-toggle-label" aria-hidden="true">
            Light
          </span>
        </button>
        <span className="rail-time" aria-live="polite">
          Milan {time}
        </span>
      </div>
    </aside>
  );
}

export function DesktopTopBar({
  theme,
  onThemeToggle,
}: {
  theme: string;
  onThemeToggle: () => void;
}) {
  return (
    <header className="desktop-top-bar">
      <nav className="desktop-nav" aria-label="Sections">
        {NAV_LINKS.slice(1).map((link) => (
          <a key={link.href} href={link.href} className="desktop-nav-link">
            {link.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="desktop-theme-toggle"
        role="switch"
        aria-checked={theme === "dark"}
        aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
        onClick={onThemeToggle}
      >
        <span className="desktop-theme-toggle-mark" aria-hidden="true"></span>
        <span className="desktop-theme-toggle-label">Light</span>
      </button>
    </header>
  );
}

export function MobileBar({
  theme,
  onThemeToggle,
}: {
  theme: string;
  onThemeToggle: () => void;
}) {
  return (
    <header className="mobile-bar">
      <nav className="mobile-nav" aria-label="Sections">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="nav-link">
            {navIcons[link.icon]}
            {link.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="theme-toggle"
        role="switch"
        aria-checked={theme === "dark"}
        aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
        onClick={onThemeToggle}
      >
        <span className="theme-toggle-track" aria-hidden="true">
          <span className="theme-toggle-knob" aria-hidden="true"></span>
        </span>
        <span className="theme-toggle-label" aria-hidden="true">
          Light
        </span>
      </button>
    </header>
  );
}
