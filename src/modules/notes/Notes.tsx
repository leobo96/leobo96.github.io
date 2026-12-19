import { EntryList } from "@leobo96/design-system/src/components/EntryList";
import { railAnchor } from "#/modules/_shared/ui/section/Section";
import type { Entry } from "#/modules/_shared/ui/layout/model";
import type { SectionRhythm } from "@leobo96/design-system";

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
  rhythm?: SectionRhythm | undefined;
}) {
  return (
    <div className={railAnchor(rhythm)}>
      <EntryList
        id={id}
        heading={heading}
        intro={intro}
        entries={entries}
        compact={compact}
        rhythm={rhythm}
      />
    </div>
  );
}
