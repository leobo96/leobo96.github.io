import { Typography } from "./Typography";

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
      <Typography
        preset="section"
        colorScheme="secondary"
        as="h2"
        id="notes-heading"
        className="mb-[8px]"
      >
        <span className="section-num text-accent-primary" aria-hidden="true">
          04
        </span>
        {" — "}Notes
      </Typography>
      <Typography
        preset="body"
        colorScheme="secondary"
        as="p"
        className="mb-[32px]"
      >
        Working notes, in draft — titles and teasers for now.
      </Typography>
      <ol className="list-none">
        {NOTES.map((n, i) => (
          <li
            key={n.title}
            className="pt-[24px] border-t border-border-subtle border-dotted flex gap-[24px]"
          >
            <Typography
              size="entryLine"
              weight="regular"
              colorScheme="muted"
              as="span"
              className="shrink-0 w-[40px] text-right"
              aria-hidden="true"
            >
              4.{i + 1}
            </Typography>
            <div className="flex-1 min-w-0">
              <Typography
                preset="label"
                colorScheme="secondary"
                as="span"
                className="mb-[6px] inline-flex items-center gap-[6px]"
              >
                Note
                <span className="text-text-secondary"> · </span>
                <span className="text-text-secondary">— not published yet</span>
              </Typography>
              <Typography
                preset="entryTitle"
                weight="bold"
                colorScheme="primary"
                as="h3"
                className="mb-[8px]"
              >
                {n.title}
              </Typography>
              <Typography
                preset="body"
                weight="regular"
                colorScheme="primary"
                as="p"
                className="mb-[10px]"
              >
                {n.teaser}
              </Typography>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
