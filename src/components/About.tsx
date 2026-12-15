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
      className="scroll-mt-[72px]"
      aria-labelledby="about-heading"
    >
      <h2
        id="about-heading"
        className="font-mono text-[14px] tracking-[0.14em] uppercase text-text-secondary mb-[8px]"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          02
        </span>
        {" — "}About
      </h2>
      <div className="grid grid-cols-[420px_1fr] gap-[64px] items-start">
        <figure className="m-0">
          <img
            src="/assets/leonardo.jpg"
            alt="Leonardo Bonaventura"
            width={480}
            height={640}
            loading="lazy"
            className="w-full h-auto block rounded-card"
          />
        </figure>
        <div className="about-text">
          <div className="flex gap-[32px] mb-[24px]">
            <div className="flex-1">
              {PROFESSION_LINES.map((line) => (
                <p
                  key={line}
                  className="font-serif text-[clamp(18px,4vw,19px)] leading-[1.65] text-text-primary mb-[14px]"
                >
                  {line}
                </p>
              ))}
            </div>
            <div className="flex-1">
              {PERSONAL_LINES.map((line) => (
                <p
                  key={line}
                  className="font-serif text-[clamp(18px,4vw,19px)] leading-[1.65] text-text-primary mb-[14px]"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
          <p className="font-serif text-[clamp(18px,4vw,19px)] text-text-secondary flex items-center gap-[8px] flex-wrap">
            <span>
              <ExternalLink href="https://www.linkedin.com/in/leonardobonaventura/">
                LinkedIn
              </ExternalLink>
            </span>
            <span className="text-text-muted text-[clamp(18px,4vw,19px)]">
              {" "}
              ·{" "}
            </span>
            <ExternalLink href="https://github.com/leobo96">
              GitHub
            </ExternalLink>
            <span className="text-text-muted text-[clamp(18px,4vw,19px)]">
              {" "}
              ·{" "}
            </span>
            <ExternalLink href="https://www.instagram.com/leobo96/">
              Instagram @leobo96
            </ExternalLink>
          </p>
        </div>
      </div>
    </section>
  );
}
