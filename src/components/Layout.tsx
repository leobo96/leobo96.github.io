import { useEffect, useState } from "react";
import { copy } from "../copy";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";
import { Typography } from "./Typography";

const NAV_LINKS = [
  { href: "#home", label: "Home", num: "01" },
  { href: "#about", label: "About", num: "02" },
  { href: "#projects", label: "Projects", num: "03" },
  { href: "#notes", label: "Notes", num: "04" },
  { href: "#stack", label: "Stack", num: "05" },
  { href: "#letture", label: "Letture", num: "06" },
];

const EXTERNAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/leonardobonaventura/",
    label: "LinkedIn",
  },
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
    <aside
      className="sticky top-0 h-[-webkit-fill-available] flex flex-col"
      data-collapsed={collapsed}
    >
      <div className="flex items-center gap-[12px] pb-[24px] border-b border-border-subtle border-dotted">
        <a
          className="inline-flex items-center gap-[6px] text-text-primary text-decoration-none"
          href="#home"
        >
          <Typography preset="markSm" weight="bold" as="span">
            LB
          </Typography>
          <span
            className="inline-block w-[28px] h-[3px] bg-vivid-once rounded-[2px]"
            aria-hidden="true"
          ></span>
          <Typography
            size="rail"
            weight="regular"
            colorScheme="secondary"
            as="span"
          >
            <span className="italic">{copy.hero.markLate}</span>
          </Typography>
        </a>
        <button
          type="button"
          className="ml-auto inline-flex items-center gap-[6px] bg-none border-none cursor-pointer text-text-secondary font-mono text-[13px] tracking-[0.12em] uppercase p-0 leading-1"
          aria-expanded={!collapsed}
          aria-controls="rail-body"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onCollapseToggle}
        >
          <Typography
            preset="tiny"
            colorScheme="secondary"
            as="span"
            aria-hidden="true"
          >
            {collapsed ? "Open rail" : "Fold rail"}
          </Typography>
          <Typography
            preset="tiny"
            colorScheme="secondary"
            as="span"
            aria-hidden="true"
          >
            {collapsed ? "→" : "←"}
          </Typography>
        </button>
      </div>
      <div
        className={[
          `flex-1 pt-[24px] flex flex-col gap-[32px]`,
          collapsed ? "hidden" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        id="rail-body"
      >
        <nav className="flex flex-col gap-[12px]" aria-label="Sections">
          {NAV_LINKS.map((link) => {
            const isActive =
              typeof window !== "undefined" &&
              window.location.hash === link.href;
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
                <span className="w-[32px] text-right">
                  <Typography
                    size="label"
                    weight="bold"
                    colorScheme="accent"
                    as="span"
                    aria-hidden="true"
                  >
                    {link.num}
                  </Typography>
                </span>
                <Typography
                  size="navLink"
                  weight="regular"
                  colorScheme="secondary"
                  as="span"
                >
                  {link.label}
                </Typography>
                {link.num === "01" && <Icon id="rail-home" />}
                {link.num === "02" && <Icon id="rail-about" />}
                {link.num === "03" && <Icon id="rail-projects" />}
                {link.num === "04" && <Icon id="rail-notes" />}
                {link.num === "05" && <Icon id="rail-stack" />}
                {link.num === "06" && <Icon id="rail-letture" />}
              </a>
            );
          })}
        </nav>
        <div className="flex flex-col gap-[10px]">
          <Typography preset="label" colorScheme="secondary" as="span">
            Elsewhere
          </Typography>
          {EXTERNAL_LINKS.map((l) => (
            <ExternalLink
              key={l.href}
              href={l.href}
              className="text-decoration-none"
            >
              <Typography
                size="navLink"
                weight="regular"
                colorScheme="primary"
                as="span"
              >
                {l.label}
              </Typography>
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
          <span
            className="w-[48px] h-[28px] bg-toggle-track rounded-pill relative inline-block"
            aria-hidden="true"
          >
            <span
              className="w-[22px] h-[22px] bg-toggle-knob rounded-full absolute top-[3px] left-[3px]"
              aria-hidden="true"
            ></span>
          </span>
          <Typography
            size="entryLine"
            weight="bold"
            colorScheme="primary"
            as="span"
            aria-hidden="true"
          >
            Light
          </Typography>
        </button>
        <Typography
          preset="label"
          colorScheme="secondary"
          as="span"
          aria-live="polite"
        >
          <span className="mt-auto">Milan {time}</span>
        </Typography>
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
      <nav
        className="flex gap-[16px] p-[10px_var(--space-container-padding)] font-serif text-[16px] text-text-primary"
        aria-label="Sections"
      >
        {NAV_LINKS.map((link) => (
          <span key={link.href} className="text-decoration-none">
            <Typography
              size="navLink"
              weight="regular"
              colorScheme="primary"
              as="a"
              href={link.href}
            >
              {link.label}
            </Typography>
          </span>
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
        <span
          className="w-[48px] h-[28px] bg-toggle-track rounded-pill relative inline-block"
          aria-hidden="true"
        >
          <span
            className="w-[22px] h-[22px] bg-toggle-knob rounded-full absolute top-[3px] left-[3px]"
            aria-hidden="true"
          ></span>
        </span>
        <Typography
          size="entryLine"
          weight="bold"
          colorScheme="primary"
          as="span"
          aria-hidden="true"
        >
          Light
        </Typography>
      </button>
    </header>
  );
}
