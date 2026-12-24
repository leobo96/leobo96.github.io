import { Section } from "@leobo96/design-system";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import { RevealList } from "@leobo96/design-system";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/* A row is the look (hairline, hook class) and the grid inside it the layout; the
   first row drops its top padding through the row's `group` marker. */
const ROW_GRID =
  "grid grid-cols-book-row items-baseline gap-x-16 py-20 group-first/row:pt-4 max-phone:grid-cols-fill max-phone:gap-y-2 max-phone:py-16 max-phone:group-first/row:pt-4";
const LEADER_LOOK =
  "border-0 border-b border-dotted border-border-dots raise-dots";

export function Reading() {
  const { LETTURE } = useContent();
  return (
    <Section id="letture" heading="Reading" rhythm="letture">
      <p className="mb-32 max-w-measure">
        <Typography preset="body" as="span">
          {LETTURE.intro}
        </Typography>
      </p>
      <RevealList as="ol">
        {LETTURE.books.map((book) => (
          <RevealList.Item key={book.primary} variant="book">
            <div className={ROW_GRID}>
              <Typography as="h3" preset="quiet">
                {book.primary}
              </Typography>
              {/* Dotted leader joins title to its secondary (review86):
                  the margin note no longer floats across a void. */}
              {book.secondary ? (
                <>
                  <div className="max-phone:hidden" aria-hidden="true">
                    <div className={LEADER_LOOK} />
                  </div>
                  <Typography as="p" preset="regular" tone="secondary">
                    {book.secondary}
                  </Typography>
                </>
              ) : null}
              {book.line ? (
                <p className="mt-2">
                  <Typography preset="regular" as="span">
                    {book.line}
                  </Typography>
                </p>
              ) : null}
            </div>
          </RevealList.Item>
        ))}
      </RevealList>
      {/* Page end (review86 V05): no end-mark — the trimmed
          trailing space and the footer hairline close the page.
          No signature repeat, no contacts; those decisions stand. */}
    </Section>
  );
}
