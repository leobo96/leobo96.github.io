import { Identity } from "#/modules/identity/About";
import { Notes } from "#/modules/notes/Notes";
import { Frontispiece } from "#/modules/frontispiece/Frontispiece";
import { Reading } from "#/modules/reading/Reading";
import { Projects } from "#/modules/projects/Projects";
import { Tools } from "#/modules/tools/Tools";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

export default Home;

/**
 * Page container: renders page content sections inside <main>.
 * Layout chrome (Navigation, Colophon, skip link) lives in SiteLayout.
 */

function Home() {
  const { PROJECT_GROUPS, NOTES, NOTES_INTRO } = useContent();

  return (
    <main
      id="main"
      tabIndex={-1}
      className="col-start-1 min-w-size-0 pb-16 max-rail:mx-auto max-rail:max-w-size-content-max"
    >
      <Frontispiece />
      <Identity />
      <Projects id="projects" heading="Projects" groups={PROJECT_GROUPS} />
      <Notes
        id="notes"
        heading="Notes"
        intro={NOTES_INTRO}
        entries={NOTES}
        compact
        rhythm="notes"
      />
      <Tools />
      <Reading />
    </main>
  );
}
