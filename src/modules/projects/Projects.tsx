import type { Entry } from "#/modules/_shared/ui/layout/model";
import { EntryList } from "@leobo96/design-system/src/components/EntryList";

export function Projects({
  id,
  heading,
  entries,
}: {
  id: string;
  heading: string;
  entries: Entry[];
}) {
  return <EntryList id={id} heading={heading} entries={entries} />;
}
