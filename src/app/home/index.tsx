import { Identity } from "#/modules/identity/About";
import { Notes } from "#/modules/notes/Notes";
import { Frontispiece } from "#/modules/frontispiece/Frontispiece";
import { Reading } from "#/modules/reading/Reading";
import { Projects } from "#/modules/projects/Projects";
import { Tools } from "#/modules/tools/Tools";
import { ToolkitStory } from "#/modules/toolkit/ToolkitStory";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

export default Home;

/**
 * Page rhythm: a masthead on the drafting field, a short "who is this", 96
 * Toolkit as a full-width dark chapter (the main story; it stands for its
 * Projects entry), then the work beside the notes, the stack and the reading.
 */

function Home() {
  const { PROJECT_GROUPS, NOTES, NOTES_INTRO } = useContent();

  return (
    <>
      <Frontispiece />
      <div className="page-width">
        <div className="px-48 max-phone:px-20">
          <Identity />
        </div>
      </div>
      <ToolkitStory />
      <div className="page-width">
        <div className="flush-sections">
          <div className="grid gap-x-48 px-48 lg:grid-cols-work max-phone:px-20">
            <Projects
              id="projects"
              heading="Projects"
              entries={PROJECT_GROUPS[0].entries}
            />
            <Notes
              id="notes"
              heading="Notes"
              intro={NOTES_INTRO}
              entries={NOTES}
            />
          </div>
        </div>
      </div>
      <div className="page-width">
        <div className="px-48 pb-16 max-phone:px-20">
          <Tools />
          <Reading />
        </div>
      </div>
    </>
  );
}
