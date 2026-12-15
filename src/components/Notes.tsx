import { copy } from "../copy";
import { Typography } from "./Typography";

export function Notes() {
  return (
    <section
      id="notes"
      className="scroll-mt-[72px]"
      aria-labelledby="notes-heading"
    >
      <div className="flex flex-col gap-[4px]">
        <Typography
          preset="section"
          colorScheme="secondary"
          as="h2"
          id="notes-heading"
        >
          <span className="section-num text-accent-primary" aria-hidden="true">
            {copy.notes.length > 0 ? "04" : ""}
          </span>
          {" — "}Notes
        </Typography>
        <Typography preset="body" colorScheme="secondary" as="p">
          Working notes, in draft — titles and teasers for now.
        </Typography>
      </div>
      <ol className="list-none">
        {copy.notes.map((n, i) => (
          <li
            key={n.title}
            className="pt-[24px] border-t border-border-subtle border-dotted flex gap-[24px]"
          >
            <span className="shrink-0 w-[40px] text-right">
              <Typography
                size="entryLine"
                weight="regular"
                colorScheme="muted"
                as="span"
                aria-hidden="true"
              >
                4.{i + 1}
              </Typography>
            </span>
            <div className="flex-1 min-w-0 flex flex-col gap-[6px]">
              <div className="inline-flex items-center gap-[6px]">
                <Typography preset="label" colorScheme="secondary" as="span">
                  {copy.rail.noteLabel}
                </Typography>
                <span className="text-text-secondary">{copy.rail.sep}</span>
                <span className="text-text-secondary">
                  {copy.rail.notPublished}
                </span>
              </div>
              <Typography
                preset="entryTitle"
                weight="bold"
                colorScheme="primary"
                as="h3"
              >
                {n.title}
              </Typography>
              <Typography
                preset="body"
                weight="regular"
                colorScheme="primary"
                as="p"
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
