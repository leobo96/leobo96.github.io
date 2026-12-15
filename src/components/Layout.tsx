import { useEffect, useState } from "react";
import { copy } from "../copy";
import { ExternalLink } from "./ExternalLink";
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
                <Typography
                  size="label"
                  weight="bold"
                  colorScheme="accent"
                  as="span"
                  aria-hidden="true"
                >
                  <span className="w-[32px] text-right">{link.num}</span>
                </Typography>
                <Typography
                  size="navLink"
                  weight="regular"
                  colorScheme="secondary"
                  as="span"
                >
                  {link.label}
                </Typography>
                {link.num === "01" && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-[4px] text-text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1" />
                  </svg>
                )}
                {link.num === "02" && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-[4px] text-text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M19 21l-7-5 7-5M5 21l14-2m-13 0l7-5 7 5M5 10l14 2" />
                  </svg>
                )}
                {link.num === "03" && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-[4px] text-text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M20 6.9A9 9 0 005 19c0 .55.113 1.063.297 1.557L9.17 19.5l4.283-1.17L20 10.15V6.9zM15.15 5.27a1 1 0 01.282.636V7c0 .552-.448 1-1 1h-4c-.552 0-1-.448-1-1V4.207c0-.237.113-.448.282-.636l1.414-1.414A1 1 0 0110.586 2h4c.272 0 .534.113.732.296l1.414 1.414a1 1 0 01.282.636z" />
                  </svg>
                )}
                {link.num === "04" && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-[4px] text-text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V9c0-1.1.9-2 2-2zm0 0v2.5c0 .134.053.264.144.356l2.678 2.678c.103.103.244.156.391.156h2.5c.35 0 .664-.181.842-.48l3.707-3.707a1 1 0 00.156-.391V7h4v2.5c0 .134.053.264.144.356l2.678 2.678c.103.103.244.156.391.156H20c.147 0 .288-.053.391-.156l3.707-3.707a1 1 0 00.156-.391V9c0-1.1-.9-2-2-2H4z" />
                  </svg>
                )}
                {link.num === "05" && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-[4px] text-text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M19.42 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 01-1-1.51L12 18l-8 6 2-2.67a7 7 0 011-1.02l.11-.22a7 7 0 01-.47-2.24l-.02-.36a8 8 0 01.55-3.57c.2-.78.53-1.5 1.06-2.07l.1-.12a14 14 0 012.42-2.8l.05-.05a12 12 0 013.26-3.18 12 12 0 013.55-.82c.16-.04.32-.04.48-.05a13.6 13.6 0 011.31-.1c.48-.02.94-.03 1.4-.03l.05-.002c.31 0 .62.01.93.03.3.02.6.05.9.08a13 13 0 011.16.28l.03.02c.41.14.81.32 1.19.54l.02.01a16 16 0 011.55 1.15c.22.17.43.36.63.57l.11.12c.39.48.58 1.09.58 1.85v1c0 .13-.01.26-.02.39l-.01.07c-.01.27-.01.54-.02.81v.06c-.01.6-.01 1.2-.03 1.8h-.01c-.01.27-.01.53-.02.8.04 1.16-.04 2.33-.18 3.48l-.02.17c-.1.78-.28 1.55-.55 2.27l-.02.05c-.36.91-.84 1.74-1.42 2.44l-.04.05c-.77.92-1.69 1.69-2.69 2.26l-.07.04c-.79.45-1.62.73-2.47.85l-.05-.01c-.61.09-1.22.15-1.83.16-.45.02-.91.03-1.35.03h-.02c-.48 0-.96-.02-1.43-.05a13.6 13.6 0 01-2.67-.53l-.05-.02a14 14 0 01-2.73-1.07l-.06-.03a12 12 0 01-3.07-1.57l-.05-.04c-.52-.47-.99-.99-1.41-1.55l-.03-.04a14 14 0 01-1.17-1.95l-.01-.03c-.2-.4-.34-.82-.41-1.26a15 15 0 01-.09-1.09v-.01c0-.27.01-.55.02-.82l-.01-.08v-.01c0-.61.02-1.23.05-1.84h.01c.01-.27.01-.53.02-.8-.04-1.16.04-2.33.18-3.48l.02-.17c.1-.78.28-1.55.55-2.27l.02-.05c.36-.91.84-1.74-1.42 2.44l-.04.05c-.77.92-1.69 1.69-2.69 2.26l-.07.04c-.79.45-1.62.73-2.47.85l-.05-.01c-.61.09-1.22.15-1.83.16-.45.02-.91.03-1.35.03h-.02c-.48 0-.96-.02-1.43-.05a13.6 13.6 0 01-2.67-.53l-.05-.02a14 14 0 01-2.73-1.07l-.06-.03a12 12 0 01-3.07-1.57l-.05-.04c-.52-.47-.99-.99-1.41-1.55l-.03-.04a14 14 0 01-1.17-1.95l-.01-.03c-.2-.4-.34-.82-.41-1.26a15 15 0 01-.09-1.09v-.01c0-.27.01-.55.02-.82l-.01-.08v-.01c0-.61.02-1.23.05-1.84h-.01c-.01.27-.01.53-.02-.8-.04-1.16.04-2.33.18-3.48l.02-.17c.1-.78.28-1.55.55-2.27l.02-.05c.36-.91.84-1.74-1.42 2.44l-.04.05c-.77.92-1.69 1.69-2.69 2.26l-.07.04c-.79.45-1.62.73-2.47.85l-.05-.01c-.61.09-1.22.15-1.83.16-.45.02-.91.03-1.35.03h-.02c-.48 0-.96-.02-1.43-.05a13.6 13.6 0 01-2.67-.53l-.05-.02a14 14 0 01-2.73-1.07l-.06-.03a12 12 0 01-3.07-1.57l-.05-.04c-.52-.47-.99-.99-1.41-1.55l-.03-.04a14 14 0 01-1.17-1.95l-.01-.03c-.2-.4-.34-.82-.41-1.26a15 15 0 01-.09-1.09v-.01c0-.27.01-.55.02-.82l-.01-.08v-.01c0-.61.02-1.23.05-1.84h-.01c-.01.27-.01.53-.02-.8-.04-1.16.04-2.33.18-3.48l.02-.17c.1-.78.28-1.55.55-2.27l.02-.05c.36-.91.84-1.74-1.42 2.44l-.04.05c-.77.92-1.69 1.69-2.69 2.26l-.07.04c-.79.45-1.62.73-2.47.85l-.05-.01c-.61.09-1.22.15-1.83.16-.45.02-.91.03-1.35.03h-.02c-.48 0-.96-.02-1.43-.05a13.6 13.6 0 01-2.67-.53l-.05-.02a14 14 0 01-2.73-1.07l-.06-.03a12 12 0 01-3.07-1.57l-.05-.04c-.52-.47-.99-.99-1.41-1.55l-.03-.04a14 14 0 01-1.17-1.95l-.01-.03c-.2-.4-.34-.82-.41-1.26a15 15 0 01-.09-1.09v-.01c0-.27.01-.55.02-.82l-.01-.08v-.01c0-.61.02-1.23.05-1.84h-.01c-.01.27-.01.53-.02-.8-.04-1.16.04-2.33.18-3.48l.02-.17c.1-.78.28-1.55.55-2.27l.02-.05c.36-.91.84-1.74-1.42 2.44l-.04.05c-.77.92-1.69 1.69-2.69 2.26l-.07.04c-.79.45-1.62.73-2.47.85l-.05-.01c-.61.09-1.22.15-1.83.16-.45.02-.91.03-1.35.03h-.02c-.48 0-.96-.02-1.43-.05a13.6 13.6 0 01-2.67-.53l-.05-.02a14 14 0 01-2.73-1.07l-.06-.03a12 12 0 01-3.07-1.57l-.05-.04c-.52-.47-.99-.99-1.41-1.55l-.03-.04a14 14 0 01-1.17-1.95l-.01-.03c-.2-.4-.34-.82-.41-1.26a15 15 0 01-.09-1.09v-.01c0-.27.01-.55.02-.82l-.01-.08v-.01c0-.61.02-1.23.05-1.84h-.01c-.01.27-.01.53-.02-.8-.04-1.16.04-2.33.18-3.48l.02-.17c.1-.78.28-1.55.55-2.27l.02-.05c.36-.91.84-1.74-1.42 2.44l-.04.05c-.77.92-1.69 1.69-2.69 2.26l-.07.04c-.79.45-1.62.73-2.47.85l-.05-.01c-.61.09-1.22.15-1.83.16-.45.02-.91.03-1.35.03h-.02c-.48 0-.96-.02-1.43-.05a13.6 13.6 0 01-2.67-.53l-.05-.02a14 14 0 01-2.73-1.07l-.06-.03a12 12 0 01-3.07-1.57l-.05-.04c-.52-.47-.99-.99-1.41-1.55l-.03-.04a14 14 0 01-1.17-1.95l-.01-.03c-.2-.4-.34-.82-.41-1.26a15 15 0 01-.09-1.09v-.01c0-.27.01-.55.02-.82l-.01-.08v-.01c0-.61.02-1.23.05-1.84h-.01c-.01.27-.01.53-.02-.8-.04-1.16.04-2.33.18-3.48l.02-.17c.1-.78.28-1.55.55-2.27l.02-.05c.36-.91.84-1.74-1.42 2.44l-.04.05c-.77.92-1.69 1.69-2.69 2.26l-.07.04c-.79.45-1.62.73-2.47.85l-.05-.01c-.61.09-1.22.15-1.83.16-.45.02-.91.03-1.35.03h-.02c-.48 0-.96-.02-1.43-.05a13.6 13.6 0 01-2.67-.53l-.05-.02a14 14 0 01-2.73-1.07l-.06-.03a12 12 0 01-3.07-1.57l-.05-.04c-.52-.47-.99-.99-1.41-1.55l-.03-.04a14 14 0 01-1.17-1.95l-.01-.03c-.2-.4-.34-.82-.41-1.26a15 15 0 01-.09-1.09v-.01c0-.27.01-.55.02-.82l-.01-.08v-.01c0-.61.02-1.23.05-1.84h-.01c-.01.27-.01.53-.02-.8" />
                  </svg>
                )}
                {link.num === "06" && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ml-[4px] text-text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                )}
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
