import { cx } from "tailwind-variants/lite";
import { Section } from "#/modules/_shared/ui/section/Section";
import { typeRole } from "#/modules/_shared/ui/typography/Typography";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import type { EntryGroup } from "#/modules/content/model";
import { EntryItem } from "#/modules/_shared/ui/entry/EntryItem";
import { Segments } from "#/modules/_shared/ui/entry/Segments";

/**
 * Projects: grouped entry list (product / AI groups). Each group carries a
 * mono heading, optional intro, optional lead entry, and its entries. No
 * entry numbers — the section heading and group heading already say what
 * each entry is. Linked entries carry the ↗ signal to their artifact.
 * The AI group is the single 96 Toolkit entry, title linking to the wiki,
 * GitHub linked in the body.
 */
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
            <h3 className={cx("mb-2", typeRole("secondaryFlow"))}>
              <Typography preset="groupLabel" as="span">
                {group}
              </Typography>
            </h3>
            {groupIntro ? (
              <p
                className={cx("mb-8 max-w-measure", typeRole("secondaryFlow"))}
              >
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
