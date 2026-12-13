import { ExternalLink } from "./ExternalLink";

const PROFESSION_LINES = [
  "Product engineer appassionato di architettura del software. Costruisco prodotti full-stack con TypeScript, React e AWS, con un interesse spiccato per il modular monolith, DDD, CQRS e architettura event-driven.",
  "Dopo una laurea triennale in Scienze Psicologiche e una magistrale in Communication Theory and Technology a Milano-Bicocca, porto in product un background di psicologia applicata al comportamento dell&#8217;utente.",
];

const PERSONAL_LINES = [
  "Viaggio, leggo, prendo note tardi.",
  "Fuori dal lavoro: Cinema Milano oggi e gli strumenti con cui lavoro con gli agenti AI.",
];

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="about-grid">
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
        <figure className="about-portrait">
          <img
            src="/leonardo.jpg"
            alt="Leonardo Bonaventura"
            width={480}
            height={640}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}
