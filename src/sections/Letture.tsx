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
      className="scroll-mt-24 pt-56 pb-28 max-rail:scroll-mt-32 max-phone:scroll-mt-40 max-phone:pt-44"
    >
      <p className="mb-16 max-w-[36em] text-text-secondary">
        <Typography preset="intro" as="span">
          {LETTURE.intro}
        </Typography>
      </p>
      <ol>
        {LETTURE.books.map((book) => (
          <li
            key={book.primary}
            className="book-row grid grid-cols-[auto_minmax(var(--spacing-24),1fr)_auto] items-baseline gap-x-16 border-0 border-t border-dotted border-border-subtle py-12 first:border-t-0 first:pt-4 max-phone:grid-cols-[minmax(0,1fr)] max-phone:gap-y-2 max-phone:py-16 max-phone:first:pt-4"
          >
            <h3 className="leading-[1.3]">
              <Typography preset="bookTitle" as="span">
                {book.primary}
              </Typography>
            </h3>
            {/* Dotted leader joins title to its secondary (review86):
                the margin note no longer floats across a void. */}
            <span
              className="border-0 border-b border-dotted border-[color-mix(in_oklch,var(--color-text-secondary)_30%,transparent)] [transform:translateY(-5px)] max-phone:hidden"
              aria-hidden="true"
            />
            <p className="text-right whitespace-nowrap text-text-secondary max-phone:text-left max-phone:whitespace-normal">
              <Typography preset="bookMeta" as="span">
                {book.secondary}
              </Typography>
            </p>
            {book.line ? (
              <p className="mt-2 text-text-secondary">
                <Typography preset="caption" as="span">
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
