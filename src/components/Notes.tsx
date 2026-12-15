import { NOTES, NOTES_INTRO } from '../content'
import { EntrySection } from '../sections/Entries'

export function Notes() {
  return <EntrySection id="notes" heading="Notes" intro={NOTES_INTRO} entries={NOTES} compact />
}
