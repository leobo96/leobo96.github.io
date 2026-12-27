import { Frontispiece } from "#/modules/frontispiece/Frontispiece";
import { Identity } from "#/modules/identity/About";
import { Notes } from "#/modules/notes/Notes";
import { Projects } from "#/modules/projects/Projects";
import { Reading } from "#/modules/reading/Reading";
import { Tools } from "#/modules/tools/Tools";
import { ToolkitStory } from "#/modules/toolkit/ToolkitStory";

export default Home;

/**
 * Page rhythm, all in the 760px column: the masthead on the drafting field, who
 * this is, 96 Toolkit as the inverse block, then projects, notes, stack and
 * reading.
 */
function Home() {
  return (
    <>
      <Frontispiece />
      <Identity />
      <ToolkitStory />
      <Projects />
      <Notes />
      <Tools />
      <div className="pb-section-y">
        <Reading />
      </div>
    </>
  );
}
