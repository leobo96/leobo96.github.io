import { Section } from "@leobo96/design-system";
import { Typography } from "@leobo96/design-system";
import type { Entry } from "#/modules/_shared/ui/layout/model";

/**
 * Unpublished notes: one compact column, italic titles at the note size, so
 * they never outweigh the shipped work beside them.
 */
export function Notes({
  id,
  heading,
  intro,
  entries,
}: {
  id: string;
  heading: string;
  intro: string;
  entries: Entry[];
}) {
  return (
    <Section id={id} heading={heading}>
      <p className="mb-32 max-w-measure">
        <Typography preset="body" as="span">
          {intro}
        </Typography>
      </p>
      <ol className="m-0 flex flex-col p-0">
        {entries.map((entry) => (
          <li
            key={entry.title}
            className="list-none border-0 border-t border-dotted border-border-subtle"
          >
            <div className="flex flex-col gap-8 py-24">
              <h3 className="type-note-title">{entry.title}</h3>
              <p className="type-note-line">
                {entry.teaser.map((segment) => segment.text).join("")}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
