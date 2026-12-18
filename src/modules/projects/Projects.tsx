import { Section } from "#/modules/_shared/ui/section/Section";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import type { EntryGroup } from "#/modules/_shared/lib/content/model";
import { EntryItem } from "#/modules/_shared/ui/entry/EntryItem";
import { Segments } from "#/modules/_shared/ui/entry/Segments";

export function Projects({
  id,
  heading,
  groups,
}: {
  id: string;
  heading: string;
  groups: EntryGroup[];
}) {
  return (
    <Section id={id} heading={heading}>
      {groups.map(
        ({
          group,
          intro: groupIntro,
          compact: groupCompact,
          lead: groupLead,
          entries: groupEntries,
        }) => (
          <div key={group} className="mt-28 first-of-type:mt-8">
            <h3 className="mb-2">
              <Typography preset="groupLabel" as="span">
                {group}
              </Typography>
            </h3>
            {groupIntro ? (
              <p className="mb-8 max-w-measure">
                <Segments segments={groupIntro} />
              </p>
            ) : null}
            {groupLead ? (
              <ol>
                <EntryItem entry={groupLead} />
              </ol>
            ) : null}
            <ol className={groupCompact ? HALVES : undefined}>
              {groupEntries.map((entry) => (
                <EntryItem
                  key={entry.title}
                  entry={entry}
                  compact={groupCompact}
                />
              ))}
            </ol>
          </div>
        ),
      )}
    </Section>
  );
}

const HALVES =
  "grid grid-cols-halves gap-x-44 max-phone:grid-cols-fill rail-compact:gap-x-32";
