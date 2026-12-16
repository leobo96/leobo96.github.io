import { useContent } from "../hooks/useContent";
import { EntrySection } from "../sections/Entries";

export function Projects() {
  const { PROJECT_GROUPS } = useContent();
  return (
    <EntrySection id="projects" heading="Projects" groups={PROJECT_GROUPS} />
  );
}
