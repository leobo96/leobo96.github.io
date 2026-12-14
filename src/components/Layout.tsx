import { useEffect, useState } from "react";
import { ExternalLink } from "./ExternalLink";

const NAV_LINKS = [
  { href: "#home", label: "Home", num: "01" },
  { href: "#about", label: "About", num: "02" },
  { href: "#projects", label: "Projects", num: "03" },
  { href: "#notes", label: "Notes", num: "04" },
  { href: "#stack", label: "Stack", num: "05" },
  { href: "#letture", label: "Letture", num: "06" },
];

const EXTERNAL_LINKS = [
  { href: "https://www.linkedin.com/in/leonardobonaventura/", label: "LinkedIn" },
  { href: "https://github.com/leobo96", label: "GitHub" },
  { href: "https://www.instagram.com/leobo96/", label: "Instagram @leobo96" },
];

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
    <aside className="sticky top-0 h-[-webkit-fill-available] flex flex-col" data-collapsed={collapsed}>
      <div className="flex items-center gap-[12px] pb-[24px] border-b border-border-subtle border-dotted">
        <a className="inline-flex items-center gap-[6px] text-text-primary font-serif font-bold text-[24px] text-decoration-none" href="#home">
          LB
          <span className="inline-block w-[28px] h-[3px] bg-vivid-once rounded-[2px]" aria-hidden="true"></span>
          <span className="font-serif italic text-[14px] text-text-secondary">notes, late</span>
        </a>
        <button
          type="button"
          className="ml-auto inline-flex items-center gap-[6px] bg-none border-none cursor-pointer text-text-secondary font-mono text-[13px] tracking-[0.12em] uppercase p-0 leading-1"
          aria-expanded={!collapsed}
          aria-controls="rail-body"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onCollapseToggle}
        >
          <span aria-hidden="true">{collapsed ? "Open rail" : "Fold rail"}</span>
          <span className="text-[12px] text-text-secondary" aria-hidden="true">{collapsed ? "→" : "←"}</span>
        </button>
      </div>
      <div className={[`flex-1 pt-[24px] flex flex-col gap-[32px]`, collapsed ? "hidden" : ""].filter(Boolean).join(" ")} id="rail-body">
        <nav className="flex flex-col gap-[12px]" aria-label="Sections">
          {NAV_LINKS.map((link) => {
            const isActive =
              typeof window !== "undefined" && window.location.hash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={[
                  "inline-flex items-center gap-[8px] text-text-secondary text-decoration-none font-serif text-[17px] leading-[1.4] border-b border-transparent pb-[2px]",
                  isActive ? "text-text-primary border-b-accent-primary" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span className="font-mono text-[13px] tracking-[0.14em] uppercase text-text-secondary w-[32px] text-right" aria-hidden="true">
                  {link.num}
                </span>
                {link.label}
              </a>
            );
          })}
        </nav>
        <div className="flex flex-col gap-[10px]">
          <p className="font-mono text-[13px] tracking-[0.12em] uppercase text-text-secondary">Elsewhere</p>
          {EXTERNAL_LINKS.map((l) => (
            <ExternalLink key={l.href} href={l.href} className="font-serif text-[16px] text-text-primary">
              {l.label}
            </ExternalLink>
          ))}
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-[8px] bg-none border-none cursor-pointer p-[8px_6px] w-[48px] min-h-[44px]"
          role="switch"
          aria-checked={theme === "dark"}
          aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
          onClick={onThemeToggle}
        >
          <span className="w-[48px] h-[28px] bg-toggle-track rounded-pill relative inline-block" aria-hidden="true">
            <span className="w-[22px] h-[22px] bg-toggle-knob rounded-full absolute top-[3px] left-[3px]" aria-hidden="true"></span>
          </span>
          <span className="font-serif text-[15px] text-text-primary" aria-hidden="true">Light</span>
        </button>
        <span className={[`font-mono text-[13px] text-text-secondary mt-auto`, collapsed ? "hidden" : ""].filter(Boolean).join(" ")} aria-live="polite">
          Milan {time}
        </span>
      </div>
    </aside>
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
    <header className="sticky top-0 bg-surface-page border-b border-border-subtle z-10">
      <nav className="flex gap-[16px] p-[10px_var(--space-container-padding)] font-serif text-[16px] text-text-primary" aria-label="Sections">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} className="text-text-primary text-decoration-none hover:text-text-secondary">
            {link.label}
          </a>
        ))}
      </nav>
      <button
        type="button"
        className="inline-flex items-center gap-[8px] bg-none border-none cursor-pointer p-[8px_6px] w-[48px] min-h-[44px]"
        role="switch"
        aria-checked={theme === "dark"}
        aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
        onClick={onThemeToggle}
      >
        <span className="w-[48px] h-[28px] bg-toggle-track rounded-pill relative inline-block" aria-hidden="true">
          <span className="w-[22px] h-[22px] bg-toggle-knob rounded-full absolute top-[3px] left-[3px]" aria-hidden="true"></span>
        </span>
        <span className="font-serif text-[15px] text-text-primary" aria-hidden="true">Light</span>
      </button>
    </header>
  );
}
