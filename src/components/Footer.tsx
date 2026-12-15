import { useExternalLinks } from "../hooks/useLinks";
import { useMilanTime } from "../hooks/useMilanTime";
import { ExternalLink } from "./ExternalLink";
import { Typography } from "./Typography";

export function Footer() {
  const { time } = useMilanTime();
  const externalLinks = useExternalLinks();

  return (
    <footer className="bg-surface-dark text-text-on-dark p-[36px_var(--space-container-padding)] mt-[var(--space-section-y)]">
      <Typography preset="markSm" weight="bold" as="span">
        LB
      </Typography>
      <span className="w-[28px] h-[3px] bg-vivid-once rounded-[2px]"></span>
      <nav className="flex gap-[16px] mb-[24px]" aria-label="Elsewhere">
        {externalLinks.map((l) => (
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
      >
        notes, late. Set in Newsreader.
      </Typography>
      <div className="flex flex-col gap-[16px]">
        <Typography
          preset="label"
          colorScheme="secondary"
          as="span"
          aria-live="polite"
        >
          Milan {time}
        </Typography>
      </div>
    </footer>
  );
}
