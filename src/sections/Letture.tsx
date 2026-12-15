import { LETTURE } from '../content'
import { Section } from '../components/Section'

/**
 * Letture: full-column primary/secondary rows of books Leonardo
 * likes or recommends, inside the site — not a list of external
 * links, and outside the sidebar. Each row shows only known
 * metadata; the one missing title is carried by its author plus
 * the known fact in the margin (round-3 review), never invented
 * and never shown as placeholder text.
 */
export function Letture() {
  return (
    <Section id="letture" heading="Letture">
      <p className="entries-intro">{LETTURE.intro}</p>
      <ol className="book-rows">
        {LETTURE.books.map((book) => (
          <li key={book.primary} className="book-row">
            <h3 className="book-title">{book.primary}</h3>
            {/* Dotted leader joins title to its secondary (review86):
                the margin note no longer floats across a void. */}
            <span className="book-leader" aria-hidden="true" />
            <p className="book-secondary">{book.secondary}</p>
            {book.line ? <p className="book-line">{book.line}</p> : null}
          </li>
        ))}
      </ol>
      {/* Page end (review86 V05): no end-mark — the trimmed
          trailing space and the footer hairline close the page.
          No signature repeat, no contacts; those decisions stand. */}
    </Section>
  )
}
