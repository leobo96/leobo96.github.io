import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";

/**
 * About: short identity card, portrait as marginal plate. Contact
 * routes are not repeated here — rail (Elsewhere) and footer carry
 * them (adversarial review 12 Dec 2026).
 */
export function About() {
  const { ABOUT } = useContent();
  return (
    <Section id="about" heading="About">
      {(heading) => (
        <div className="about-grid">
          <div className="about-text">
            {heading}
            <div className="about-copy">
              {ABOUT.paragraphs.map((paragraph) => (
                <Typography
                  preset="body"
                  as="p"
                  className="about-story"
                  key={paragraph.slice(0, 24)}
                >
                  {paragraph}
                </Typography>
              ))}
            </div>
          </div>
          <figure className="about-portrait">
            <span className="about-portrait-frame">
              <img
                src="/leonardo.jpg"
                alt="Leonardo Bonaventura"
                width={480}
                height={640}
                fetchPriority="high"
              />
            </span>
          </figure>
        </div>
      )}
    </Section>
  );
}
