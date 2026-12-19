import type { EntryGroup } from "#/modules/_shared/ui/layout/model";
import { EntryList } from "@leobo96/design-system/src/components/EntryList";
import { railAnchor } from "#/modules/_shared/ui/section/Section";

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
    <div className={railAnchor()}>
      <EntryList id={id} heading={heading} groups={groups} />
    </div>
  );
}
