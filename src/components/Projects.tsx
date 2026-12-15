import { PROJECT_GROUPS } from '../content'
import { EntrySection } from '../sections/Entries'

export function Projects() {
  return <EntrySection id="projects" heading="Projects" groups={PROJECT_GROUPS} />
}
