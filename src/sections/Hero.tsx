import { SIGNATURE_RULE } from "../components/signatureRule";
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
    <section
      id="home"
      className="scroll-mt-8 border-0 pt-72 pb-56 *:not-data-draw:animate-hero-rise max-rail:scroll-mt-16 max-rail:pt-48 max-rail:pb-44 max-phone:scroll-mt-[36px] max-phone:py-40 [&>:nth-child(2)]:[animation-delay:40ms] [&>:nth-child(3)]:[animation-delay:80ms] [&>:nth-child(4)]:[animation-delay:120ms] [&>:nth-child(5)]:[animation-delay:160ms] motion-reduce:*:animate-none print:*:animate-none"
      aria-labelledby="home-heading"
    >
      <span
        className="mb-24 flex flex-col items-start max-phone:mb-16 rail:hidden print:flex"
        aria-hidden="true"
      >
        <Typography preset="signatureMark" as="span">
          {SIGNATURE.mark}
        </Typography>
      </span>
      <span className={SIGNATURE_RULE} data-draw />
      <span
        className="mt-4 font-serif text-[16px] leading-[1.3] text-text-secondary italic"
        aria-hidden="true"
      >
        <Typography preset="signatureNote" as="span">
          {SIGNATURE.note}
        </Typography>
      </span>
      <Typography preset="name" as="h1" id="home-heading">
        {HOME.name}
      </Typography>
      <p className="mt-16 text-[clamp(21px,2.6vw,26px)] leading-[1.3] font-semibold text-text-primary">
        <span>
          {HOME.titleSegments.map((segment, i) => (
            <span key={segment}>
              {i > 0 ? (
                <span className="[@media(max-width:522px)]:hidden"> · </span>
              ) : null}
              <span className="whitespace-nowrap [@media(max-width:522px)]:block">
                <Typography preset="jobTitle" as="span">
                  {segment}
                </Typography>
              </span>
            </span>
          ))}
        </span>
      </p>
      {HOME.lines.map((line) => (
        <p
          className="mt-16 max-w-[34em] leading-[1.55] text-balance text-text-secondary max-phone:text-[19px] max-phone:tracking-[-0.005em]"
          key={line}
        >
          <Typography preset="heroLine" as="span">
            {line}
          </Typography>
        </p>
      ))}
    </section>
  );
}
