import { ExternalLink } from "./ExternalLink";

const PROFESSION_LINES = [
  "I'm a Product Engineer with a particular passion for software architecture and developer experience.",
  "A BSc in Psychological Science, then an MSc in Communication Theory and Technology at Milano-Bicocca, and a certificate in product management. Moneyfarm before Plannix, where I work on fintech product now. The Plannix work itself is below.",
];

const PERSONAL_LINES = [
  "Travel, read, take notes late.",
  "",
];

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="about-grid">
        <figure className="about-portrait">
          <img
            src="/assets/leonardo.jpg"
            alt="Leonardo Bonaventura"
            width={480}
            height={640}
            loading="lazy"
          />
        </figure>
        <div className="about-text">
          <h2 id="about-heading" className="section-heading">
            <span className="section-num" aria-hidden="true">
              02
            </span>
            {" — "}About
          </h2>
          <div className="about-copy">
            <div className="about-half">
              <p className="about-story">{PROFESSION_LINES[0]}</p>
              <p className="about-story">{PROFESSION_LINES[1]}</p>
            </div>
            <div className="about-half">
              <p className="about-story">{PERSONAL_LINES[0]}</p>
              <p className="about-story">{PERSONAL_LINES[1]}</p>
            </div>
          </div>
          <p className="about-links">
            <span>
              <ExternalLink href="https://www.linkedin.com/in/leonardobonaventura/">
                LinkedIn
              </ExternalLink>
            </span>
            <span> · </span>
            <ExternalLink href="https://github.com/leobo96">
              GitHub
            </ExternalLink>
            <span> · </span>
            <ExternalLink href="https://www.instagram.com/leobo96/">
              Instagram @leobo96
            </ExternalLink>
          </p>
        </div>
      </div>
    </section>
  );
}
