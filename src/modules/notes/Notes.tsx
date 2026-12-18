import { cx } from "tailwind-variants/lite";
import {
  Section,
  type SectionRhythm,
} from "#/modules/_shared/ui/section/Section";
import { typeRole } from "#/modules/_shared/ui/typography/Typography";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import type { Entry } from "#/modules/content/model";
import { EntryItem } from "#/modules/_shared/ui/entry/EntryItem";

/**
 * Notes: compact entry list (two-column grid, smaller titles, no link
 * affordance). No intro line over the section; the italic secondary titles
 * still never read like linked titles.
 */
export function Notes({
  id,
  heading,
  intro,
  entries,
  compact = false,
  rhythm,
}: {
  id: string;
  heading: string;
  intro?: string;
  entries: Entry[];
  compact?: boolean;
  rhythm?: SectionRhythm;
}) {
  return (
    <Section id={id} heading={heading} rhythm={rhythm}>
      {intro ? (
        <p className={cx("mb-16 max-w-measure", typeRole("secondaryFlow"))}>
          <Typography preset="intro" as="span">
            {intro}
          </Typography>
        </p>
      ) : null}
      <ol className={compact ? HALVES : undefined}>
        {entries.map((entry) => (
          <EntryItem key={entry.title} entry={entry} compact={compact} />
        ))}
      </ol>
    </Section>
  );
}

const HALVES =
  "grid grid-cols-halves gap-x-44 max-phone:grid-cols-fill rail-compact:gap-x-32";
