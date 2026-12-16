import { useContent } from "../hooks/useContent";
import { EntrySection } from "../sections/Entries";

export function Notes() {
  const { NOTES, NOTES_INTRO } = useContent();
  return (
    <EntrySection
      id="notes"
      heading="Notes"
      intro={NOTES_INTRO}
      entries={NOTES}
      compact
    />
  );
}
