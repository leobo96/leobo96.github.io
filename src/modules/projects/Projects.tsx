import type { EntryGroup } from "#/modules/_shared/lib/content/model";
import { EntryList } from "#/modules/_shared/ui/entry/EntryList";

export function Projects({
  id,
  heading,
  groups,
}: {
  id: string;
  heading: string;
  groups: EntryGroup[];
}) {
  return <EntryList id={id} heading={heading} groups={groups} />;
}
