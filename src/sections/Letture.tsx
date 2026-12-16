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
    <Section id="letture" heading="Letture">
      <p className="entries-intro">
        <Typography
          preset="entryLine"
          weight="regular"
          colorScheme="secondary"
          as="span"
        >
          {LETTURE.intro}
        </Typography>
      </p>
      <ol className="book-rows">
        {LETTURE.books.map((book) => (
          <li key={book.primary} className="book-row">
            <h3 className="book-title">
              <Typography preset="bookTitle" as="span">
                {book.primary}
              </Typography>
            </h3>
            {/* Dotted leader joins title to its secondary (review86):
                the margin note no longer floats across a void. */}
            <span className="book-leader" aria-hidden="true" />
            <p className="book-secondary">
              <Typography
                preset="entryLine"
                weight="regular"
                colorScheme="secondary"
                as="span"
              >
                {book.secondary}
              </Typography>
            </p>
            {book.line ? (
              <p className="book-line">
                <Typography
                  preset="entryLine"
                  weight="regular"
                  colorScheme="secondary"
                  as="span"
                >
                  {book.line}
                </Typography>
              </p>
            ) : null}
          </li>
        ))}
      </ol>
      {/* Page end (review86 V05): no end-mark — the trimmed
          trailing space and the footer hairline close the page.
          No signature repeat, no contacts; those decisions stand. */}
    </Section>
  );
}
