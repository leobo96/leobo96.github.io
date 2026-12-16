import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";
import { MilanTime } from "./MilanTime";

/** Footer colophon; App renders the same markup inline in the page flow. */
export function Footer() {
  const { ABOUT, FOOTER, SIGNATURE } = useContent();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-body">
          <Typography
            preset="markSm"
            weight="bold"
            colorScheme="secondary"
            as="span"
            aria-hidden="true"
          >
            {SIGNATURE.mark}
          </Typography>
          <span className="signature-rule" />
          <Typography
            preset="markSm"
            colorScheme="secondary"
            as="span"
            aria-hidden="true"
          >
            {SIGNATURE.note}
          </Typography>
          <nav className="footer-links" aria-label="Elsewhere">
            {ABOUT.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Typography size="navLink" colorScheme="secondary" as="span">
                  {l.label}
                </Typography>
                <span className="ext-icon" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </nav>
          <Typography
            preset="entryLine"
            weight="regular"
            colorScheme="secondary"
            as="p"
          >
            {FOOTER.colophon}
          </Typography>
          <MilanTime className="footer-time" />
        </div>
      </div>
    </footer>
  );
}
