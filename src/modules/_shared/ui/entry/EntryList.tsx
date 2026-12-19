import {
  Section,
  type SectionRhythm,
} from "#/modules/_shared/ui/section/Section";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import type { Entry, EntryGroup } from "#/modules/_shared/lib/content/model";
import { EntryItem } from "#/modules/_shared/ui/entry/EntryItem";
import { Segments } from "#/modules/_shared/ui/entry/Segments";

/* One sectioned list of ledger entries: intro, an optional lead entry,
   then the entry rows. Used by Projects (multi-group) and Notes (single
   list). HALVES lives here once instead of on every page. */
const HALVES =
  "grid grid-cols-halves gap-x-44 max-phone:grid-cols-fill rail-compact:gap-x-32";

type SiteRhythm = "about" | "notes" | "letture";

export function EntryList({
  id,
  heading,
  intro,
  entries,
  compact = false,
  rhythm,
  lead,
  groups,
}: {
  id: string;
  heading: string;
  intro?: string;
  entries?: Entry[];
  compact?: boolean;
  rhythm?: SiteRhythm | SectionRhythm | undefined;
  lead?: Entry;
  groups?: EntryGroup[];
}) {
  return (
    <Section id={id} heading={heading} rhythm={rhythm}>
      {intro ? (
        <p className="mb-16 max-w-measure">
          <Typography preset="intro" as="span">
            {intro}
          </Typography>
        </p>
      ) : null}
      {groups ? (
        groups.map((g) => (
          <div key={g.group} className="mt-28 first-of-type:mt-8">
            <h3 className="mb-2">
              <Typography preset="groupLabel" as="span">
                {g.group}
              </Typography>
            </h3>
            {g.intro ? (
              <p className="mb-8 max-w-measure">
                <Segments segments={g.intro} />
              </p>
            ) : null}
            {g.lead ? (
              <ol>
                <EntryItem entry={g.lead} />
              </ol>
            ) : null}
            <ol className={g.compact ? HALVES : undefined}>
              {g.entries.map((entry) => (
                <EntryItem
                  key={entry.title}
                  entry={entry}
                  compact={g.compact}
                />
              ))}
            </ol>
          </div>
        ))
      ) : (
        <>
          {lead ? (
            <ol>
              <EntryItem entry={lead} />
            </ol>
          ) : null}
          <ol className={compact ? HALVES : undefined}>
            {(entries ?? []).map((entry) => (
              <EntryItem key={entry.title} entry={entry} compact={compact} />
            ))}
          </ol>
        </>
      )}
    </Section>
  );
}
