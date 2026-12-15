import { useEffect, useState } from "react";
import { ExternalLink } from "./ExternalLink";
import { Typography } from "./Typography";

const EXTERNAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/leonardobonaventura/",
    label: "LinkedIn",
  },
  { href: "https://github.com/leobo96", label: "GitHub" },
  { href: "https://www.instagram.com/leobo96/", label: "Instagram @leobo96" },
];

export function Footer() {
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
    <footer className="bg-surface-dark text-text-on-dark p-[36px_var(--space-container-padding)] mt-[var(--space-section-y)]">
      <Typography
        preset="markSm"
        weight="bold"
        as="span"
        className="text-text-on-dark"
      >
        LB
      </Typography>
      <span className="w-[28px] h-[3px] bg-vivid-once rounded-[2px]"></span>
      <nav className="flex gap-[16px] mb-[24px]" aria-label="Elsewhere">
        {EXTERNAL_LINKS.map((l) => (
          <ExternalLink
            key={l.href}
            href={l.href}
            className="text-decoration-none"
          >
            <Typography
              size="navLink"
              weight="regular"
              colorScheme="on-dark"
              as="span"
            >
              {l.label}
            </Typography>
          </ExternalLink>
        ))}
      </nav>
      <Typography
        size="entryLine"
        weight="regular"
        colorScheme="secondary"
        as="p"
        className="italic"
      >
        notes, late. Set in Newsreader.
      </Typography>
      <Typography
        preset="label"
        colorScheme="secondary"
        as="span"
        className="block mt-[24px]"
        aria-live="polite"
      >
        Milan {time}
      </Typography>
    </footer>
  );
}
