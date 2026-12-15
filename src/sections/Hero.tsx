import { HOME, SIGNATURE } from '../content'

/**
 * Home frontispiece: LB signature (mark, magenta rule, "notes, late")
 * over the name at ≤1024px, where the rail is absent; on desktop the
 * sticky rail carries the signature as running head and the hero copy
 * steps aside — one signature per screen (review-cento N-01). Then the
 * exact job title as subtitle under the name, in two nowrap segments
 * joined by a middot span that drops when they stack on a phone
 * (review87), and one line.
 */
export function Hero() {
  return (
    <section id="home" className="section hero" aria-labelledby="home-heading">
      <p className="signature hero-signature" aria-hidden="true">
        <span className="signature-mark">{SIGNATURE.mark}</span>
        <span className="signature-rule" />
        <span className="signature-note">{SIGNATURE.note}</span>
      </p>
      <h1 id="home-heading">{HOME.name}</h1>
      <p className="hero-title-line">
        {HOME.titleSegments.map((segment, i) => (
          <span key={segment}>
            {i > 0 ? <span className="hero-title-sep"> · </span> : null}
            <span className="hero-title-segment">{segment}</span>
          </span>
        ))}
      </p>
      {HOME.lines.map((line) => (
        <p className="hero-line" key={line}>
          {line}
        </p>
      ))}
    </section>
  )
}
