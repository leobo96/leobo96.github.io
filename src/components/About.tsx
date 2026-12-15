import { ExternalLink } from "./ExternalLink";

const PROFESSION_LINES = [
  "I'm a Product Engineer with a particular passion for software architecture and developer experience.",
  "A BSc in Psychological Science, then an MSc in Communication Theory and Technology at Milano-Bicocca, and a certificate in product management. Moneyfarm before Plannix, where I work on fintech product now. The Plannix work itself is below.",
];

const PERSONAL_LINES = ["Travel, read, take notes late."];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-72"
      aria-labelledby="about-heading"
    >
      <h2
        id="about-heading"
        className="font-mono text-14 tracking-014 uppercase text-text-secondary mb-8"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          02
        </span>
        {" — "}About
      </h2>
      <div className="grid grid-420 items-start">
        <figure className="m-0">
          <img
            src="/assets/leonardo.jpg"
            alt="Leonardo Bonaventura"
            width={480}
            height={640}
            loading="lazy"
            className="w-full h-auto block"
          />
        </figure>
        <div className="about-text">
          <div className="flex gap-32 mb-24">
            <div className="flex-1">
              {PROFESSION_LINES.map((line) => (
                <p
                  key={line}
                  className="font-serif text-body leading-165 text-text-primary mb-14"
                >
                  {line}
                </p>
              ))}
            </div>
            <div className="flex-1">
              {PERSONAL_LINES.map((line) => (
                <p
                  key={line}
                  className="font-serif text-body leading-165 text-text-primary mb-14"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
          <p className="font-serif text-body text-text-secondary flex items-center gap-8 flex-wrap">
            <span>
              <ExternalLink href="https://www.linkedin.com/in/leonardobonaventura/">
                LinkedIn
              </ExternalLink>
            </span>
            <span className="text-text-muted text-body"> · </span>
            <ExternalLink href="https://github.com/leobo96">
              GitHub
            </ExternalLink>
            <span className="text-text-muted text-body"> · </span>
            <ExternalLink href="https://www.instagram.com/leobo96/">
              Instagram @leobo96
            </ExternalLink>
          </p>
        </div>
      </div>
    </section>
  );
}
