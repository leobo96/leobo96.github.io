import { Card, CardGrid, Section } from "@leobo96/design-system";
import { Glyph } from "#/modules/_shared/ui/icons/Glyph";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

export function Reading() {
  const { reading } = useContent();
  return (
    <Section
      rhythm="plain"
      id="letture"
      heading={reading.heading}
      intro={reading.intro}
    >
      <CardGrid variant="flat">
        {reading.books.map((book) => (
          <Card
            key={book.glyph}
            variant="flat"
            titleAs="h3"
            icon={<Glyph name={book.glyph} />}
            title={book.title}
            meta={book.by}
          />
        ))}
      </CardGrid>
    </Section>
  );
}
