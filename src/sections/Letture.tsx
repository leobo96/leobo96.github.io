import { Box, Grid } from "../components/layout/index";
import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";

/**
 * Letture: full-column primary/secondary rows of books Leonardo
 * likes or recommends, inside the site — not a list of external
 * links, and outside the sidebar. Each row shows only known
 * metadata; the one missing title is carried by its author plus
 * the known fact in the margin (round-3 review), never invented
 * and never shown as placeholder text.
 */
export function Letture() {
  const { LETTURE } = useContent();
  return (
    <Section
      id="letture"
      heading="Letture"
      layout={{
        scrollMt: { base: 24, "max-rail": 32, "max-phone": 40 },
        pt: { base: 56, "max-phone": 44 },
        pb: 28,
      }}
    >
      <Typography as="p" preset="secondaryFlow" mb={16} maxW="measure">
        <Typography preset="intro" as="span">
          {LETTURE.intro}
        </Typography>
      </Typography>
      <ol>
        {LETTURE.books.map((book) => (
          <Grid
            as="li"
            key={book.primary}
            columns={{ base: "book-row", "max-phone": "fill" }}
            align="baseline"
            gapX={16}
            gapY={{ "max-phone": 2 }}
            py={{ base: 12, "max-phone": 16 }}
            pt={{ first: 4, "max-phone:first": 4 }}
            className="book-row border-0 border-t border-dotted border-border-subtle first:border-t-0"
          >
            <Typography as="h3" preset="bookTitleBlock">
              <Typography preset="bookTitle" as="span">
                {book.primary}
              </Typography>
            </Typography>
            {/* Dotted leader joins title to its secondary (review86):
                the margin note no longer floats across a void. */}
            <Box
              as="span"
              display={{ "max-phone": "none" }}
              className="border-0 border-b border-dotted border-border-dots raise-dots"
              aria-hidden="true"
            />
            <Typography as="p" preset="bookMetaBlock">
              <Typography preset="bookMeta" as="span">
                {book.secondary}
              </Typography>
            </Typography>
            {book.line ? (
              <Typography as="p" preset="secondaryFlow" mt={2}>
                <Typography preset="caption" as="span">
                  {book.line}
                </Typography>
              </Typography>
            ) : null}
          </Grid>
        ))}
      </ol>
      {/* Page end (review86 V05): no end-mark — the trimmed
          trailing space and the footer hairline close the page.
          No signature repeat, no contacts; those decisions stand. */}
    </Section>
  );
}
