import { cx } from "tailwind-variants/lite";
import { Section } from "#/modules/_shared/ui/section/Section";
import {
  Typography,
  typeRole,
} from "@leobo96/design-system/src/components/Typography";
import { useContent } from "#/modules/_shared/lib/content/useContent";

/* A row is the look (hairline, hook class) and the grid inside it the layout; the
   first row drops its top padding through the row's `group` marker. */
const ROW_LOOK =
  "group/row book-row border-0 border-t border-dotted border-border-subtle first:border-t-0";
const ROW_GRID =
  "grid grid-cols-book-row items-baseline gap-x-16 py-12 group-first/row:pt-4 max-phone:grid-cols-fill max-phone:gap-y-2 max-phone:py-16 max-phone:group-first/row:pt-4";
const LEADER_LOOK =
  "border-0 border-b border-dotted border-border-dots raise-dots";

/**
 * Letture: full-column primary/secondary rows of books Leonardo
 * likes or recommends, inside the site — not a list of external
 * links, and outside the sidebar. Each row shows only known
 * metadata; the one missing title is carried by its author plus
 * the known fact in the margin (round-3 review), never invented
 * and never shown as placeholder text.
 */
export function Reading() {
  const { LETTURE } = useContent();
  return (
    <Section id="letture" heading="Reading" rhythm="letture">
      <p className={cx("mb-16 max-w-measure", typeRole("secondaryFlow"))}>
        <Typography preset="intro" as="span">
          {LETTURE.intro}
        </Typography>
      </p>
      <ol>
        {LETTURE.books.map((book) => (
          <li key={book.primary} className={ROW_LOOK}>
            <div className={ROW_GRID}>
              <Typography as="h3" preset="bookTitleBlock">
                <Typography preset="bookTitle" as="span">
                  {book.primary}
                </Typography>
              </Typography>
              {/* Dotted leader joins title to its secondary (review86):
                  the margin note no longer floats across a void. */}
              <div className="max-phone:hidden" aria-hidden="true">
                <div className={LEADER_LOOK} />
              </div>
              <Typography as="p" preset="bookMetaBlock">
                <Typography preset="bookMeta" as="span">
                  {book.secondary}
                </Typography>
              </Typography>
              {book.line ? (
                <p className={cx("mt-2", typeRole("secondaryFlow"))}>
                  <Typography preset="caption" as="span">
                    {book.line}
                  </Typography>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      {/* Page end (review86 V05): no end-mark — the trimmed
          trailing space and the footer hairline close the page.
          No signature repeat, no contacts; those decisions stand. */}
    </Section>
  );
}
