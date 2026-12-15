import { ABOUT, FOOTER, SIGNATURE } from '../content'
import { MilanTime } from './MilanTime'

/** Footer colophon; App renders the same markup inline in the page flow. */
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner"><div className="footer-body">
        <p className="signature footer-signature" aria-hidden="true"><span className="signature-mark">{SIGNATURE.mark}</span><span className="signature-rule" /></p>
        <nav className="footer-links" aria-label="Elsewhere">{ABOUT.links.map((l) => (<a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<span className="ext-icon" aria-hidden="true">↗</span></a>))}</nav>
        <p className="footer-colophon">{FOOTER.colophon} <MilanTime className="footer-time" /></p>
      </div></div>
    </footer>
  )
}
