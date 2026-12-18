import { EntryList } from "#/modules/_shared/ui/entry/EntryList";
import type { Entry } from "#/modules/_shared/lib/content/model";
import type { SectionRhythm } from "#/modules/_shared/ui/section/Section";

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
    <EntryList
      id={id}
      heading={heading}
      intro={intro}
      entries={entries}
      compact={compact}
      rhythm={rhythm}
    />
  );
}
