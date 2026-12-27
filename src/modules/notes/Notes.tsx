import { Card, CardGrid } from "@leobo96/design-system";
import { Glyph } from "#/modules/_shared/ui/icons/Glyph";
import { Block } from "#/modules/_shared/ui/layout/Block";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/** Unpublished notes: italic titles in flat cards, so they stay quieter than
 * the projects above. */
export function Notes() {
  const { notes } = useContent();
  return (
    <Block id="notes" heading={notes.heading} intro={notes.intro}>
      <CardGrid variant="flat">
        {notes.entries.map((note) => (
          <Card
            key={note.glyph}
            variant="flat"
            titleAs="h3"
            titleStyle="italic"
            icon={<Glyph name={note.glyph} />}
            title={note.title}
            meta={note.meta}
          />
        ))}
      </CardGrid>
    </Block>
  );
}
