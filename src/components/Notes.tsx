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
    <section id="notes" className="section" aria-labelledby="notes-heading">
      <h2 id="notes-heading" className="section-heading">
        <span className="section-num" aria-hidden="true">
          04
        </span>
        {" — "}Notes
      </h2>
      <p className="notes-intro">
        Working notes, in draft — titles and teasers for now.
      </p>
      <ol className="entries">
        {NOTES.map((n, i) => (
          <li key={n.title} className="entry entry-unpublished">
            <span className="entry-num" aria-hidden="true">
              4.{i + 1}
            </span>
            <div className="entry-body">
              <p className="entry-label">
                Note
                <span className="entry-signal entry-signal-unpublished">
                  {" "}
                  — not published yet
                </span>
              </p>
              <h3 className="entry-title">{n.title}</h3>
              <p className="entry-teaser">{n.teaser}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
