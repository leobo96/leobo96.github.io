import { useEffect, useState } from "react";
import { ExternalLink } from "./ExternalLink";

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
      <p
        className="inline-flex items-center gap-[8px] mb-[16px]"
        aria-hidden="true"
      >
        <span className="font-serif font-bold text-[24px] text-text-on-dark">
          LB
        </span>
        <span className="w-[28px] h-[3px] bg-vivid-once rounded-[2px]"></span>
      </p>
      <nav className="flex gap-[16px] mb-[24px]" aria-label="Elsewhere">
        {EXTERNAL_LINKS.map((l) => (
          <ExternalLink
            key={l.href}
            href={l.href}
            className="font-serif text-[16px] text-text-on-dark text-decoration-none"
          >
            {l.label}
          </ExternalLink>
        ))}
      </nav>
      <p className="font-serif text-[15px] text-text-secondary italic">
        notes, late. Set in Newsreader.
      </p>
      <span
        className="block mt-[24px] font-mono text-[13px] tracking-[0.12em] uppercase text-text-secondary"
        aria-live="polite"
      >
        Milan {time}
      </span>
    </footer>
  );
}
