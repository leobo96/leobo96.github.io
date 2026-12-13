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
  return (
    <footer className="site-footer">
      <p className="signature footer-signature" aria-hidden="true">
        <span className="signature-mark">LB</span>
        <span className="signature-rule"></span>
      </p>
      <nav className="footer-links" aria-label="Elsewhere">
        {EXTERNAL_LINKS.map((l) => (
          <ExternalLink key={l.href} href={l.href} className="footer-link">
            {l.label}
          </ExternalLink>
        ))}
      </nav>
      <p className="footer-colophon">notes, late. Set in Newsreader.</p>
    </footer>
  );
}
