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
      <Typography preset="intro" as="p" className="entries-intro">
        {LETTURE.intro}
      </Typography>
      <ol className="book-rows">
        {LETTURE.books.map((book) => (
          <li key={book.primary} className="book-row">
            <Typography preset="bookTitle" as="h3" className="book-title">
              {book.primary}
            </Typography>
            {/* Dotted leader joins title to its secondary (review86):
                the margin note no longer floats across a void. */}
            <span className="book-leader" aria-hidden="true" />
            <Typography preset="bookMeta" as="p" className="book-secondary">
              {book.secondary}
            </Typography>
            {book.line ? (
              <Typography preset="caption" as="p" className="book-line">
                {book.line}
              </Typography>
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
