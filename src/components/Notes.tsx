const NOTES = [
  {
    title: "Consolidating Lambda into Hono at Plannix",
    teaser:
      "My proposal; we moved many Lambda functions into a few well-organised Hono apps, domain by domain. Deploys got faster and safer.",
  },
  {
    title: "What customer support taught me",
    teaser:
      "From a user&#8217;s report to the fix or the answer, and a help centre built from real questions.",
  },
  {
    title: "How I work with AI, in practice",
    teaser:
      "I decide structure and trade-offs; AI implements; tests and CI verify. What that split means day to day, and where the mechanisms live.",
  },
  {
    title: "Track decisions, not clicks",
    teaser:
      "A proposal, not built: name analytics events after the decision a person makes, not the click. The audit side exists; the scheme does not.",
  },
];

export function Notes() {
  return (
    <section
      id="notes"
      className="scroll-mt-[72px]"
      aria-labelledby="notes-heading"
    >
      <h2
        id="notes-heading"
        className="font-mono text-[14px] tracking-[0.14em] uppercase text-text-secondary mb-[8px]"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          04
        </span>
        {" — "}Notes
      </h2>
      <p className="font-serif text-[clamp(18px,4vw,19px)] leading-[1.65] text-text-secondary mb-[32px]">
        Working notes, in draft — titles and teasers for now.
      </p>
      <ol className="list-none">
        {NOTES.map((n, i) => (
          <li
            key={n.title}
            className="pt-[24px] border-t border-border-subtle border-dotted flex gap-[24px]"
          >
            <span
              className="font-mono text-[15px] text-text-muted shrink-0 w-[40px] text-right"
              aria-hidden="true"
            >
              4.{i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <span className="font-mono text-[13px] tracking-[0.12em] uppercase text-text-secondary mb-[6px] inline-flex items-center gap-[6px]">
                Note
                <span className="text-text-secondary"> · </span>
                <span className="text-text-secondary">— not published yet</span>
              </span>
              <h3 className="font-serif text-[clamp(24px,4vw,27px)] font-bold leading-[1.25] text-text-primary mb-[8px]">
                {n.title}
              </h3>
              <p className="font-serif text-[clamp(18px,4vw,19px)] leading-[1.65] text-text-primary mb-[10px]">
                {n.teaser}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
