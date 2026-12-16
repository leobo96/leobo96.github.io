import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";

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
  const { HOME, SIGNATURE } = useContent();
  return (
    <section id="home" className="section hero" aria-labelledby="home-heading">
      <span className="signature hero-signature" aria-hidden="true">
        <Typography preset="signatureMark" as="span">
          {SIGNATURE.mark}
        </Typography>
      </span>
      <span className="signature-rule" />
      <Typography
        preset="signatureNote"
        as="span"
        className="signature-note"
        aria-hidden="true"
      >
        {SIGNATURE.note}
      </Typography>
      <Typography preset="name" as="h1" id="home-heading">
        {HOME.name}
      </Typography>
      <p className="hero-title-line">
        <span>
          {HOME.titleSegments.map((segment, i) => (
            <span key={segment}>
              {i > 0 ? <span className="hero-title-sep"> · </span> : null}
              <Typography
                preset="jobTitle"
                as="span"
                className="hero-title-segment"
              >
                {segment}
              </Typography>
            </span>
          ))}
        </span>
      </p>
      {HOME.lines.map((line) => (
        <Typography preset="heroLine" as="p" className="hero-line" key={line}>
          {line}
        </Typography>
      ))}
    </section>
  );
}
