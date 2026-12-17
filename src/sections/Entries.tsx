import { ExternalLink } from "../components/ExternalLink";
import { ExtIcon } from "../components/ExtIcon";
import { Box, cx, type LayoutProps, Stack } from "../components/layout/index";
import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import type { Entry, EntryGroup, Segment } from "../content";

/* Inline links grow a >=44px hit box with padding; the negative margin
   keeps the line rhythm where it was. */
const INLINE_LINK = "transition-link duration-ledger ease-out";
const INLINE_LINK_LAYOUT: LayoutProps = {
  display: "inline-block",
  mx: "-4",
  px: 4,
};

/* A product entry with a figure: text column beside the poster. */
const FIGURE_ROW: LayoutProps = {
  display: "grid",
  columns: { base: "entry-figure", "max-phone": "entry-figure-phone" },
  align: { base: "stretch", "max-phone": "start" },
  gapX: { base: 32, "max-phone": 16 },
};
const TEXT_COLUMN: LayoutProps = {
  col: 2,
  row: 1,
  display: "flex",
  minW: 0,
  direction: "col",
  justify: "between",
};
/* Notes and compact groups: two columns. */
const HALVES: LayoutProps = {
  display: "grid",
  columns: { base: "halves", "max-phone": "fill" },
  gapX: { base: 44, "rail-compact": 32 },
};

function Segments({ segments, tall }: { segments: Segment[]; tall?: boolean }) {
  return (
    <>
      {segments.map((segment, i) =>
        segment.href ? (
          <ExternalLink
            key={i}
            {...INLINE_LINK_LAYOUT}
            my={tall ? "-12" : "-8"}
            py={tall ? 12 : 8}
            className={INLINE_LINK}
            href={segment.href}
          >
            <Typography preset="inlineLink" as="span">
              {segment.text}
            </Typography>
            <ExtIcon entry />
          </ExternalLink>
        ) : (
          <Typography preset="inlineLink" as="span">
            {segment.text}
          </Typography>
        ),
      )}
    </>
  );
}

/* Product logo lockup in the entry head (Leonardo, 16 Dec 2026):
   every product mark is the same squircle tile before the serif
   title. Third-party marks render grayscale so brand colours never
   enter the palette; the 96* mark keeps its palette colours. */
function EntryTitle({
  entry,
  compact,
  linked,
}: {
  entry: Entry;
  compact?: boolean;
  linked?: boolean;
}) {
  const title = (
    <Typography preset={compact ? "entryTitleCompact" : "entryTitle"} as="span">
      {entry.title}
      {entry.logo === "asterisk" ? (
        <Typography preset="accentMark" as="span" aria-hidden="true">
          *
        </Typography>
      ) : null}
      {linked ? <ExtIcon entry /> : null}
    </Typography>
  );
  if (!entry.logo || entry.logo === "asterisk") return title;
  const img = (
    <Box
      as="img"
      src={entry.logo.src}
      alt={entry.logo.alt}
      width={entry.logo.width}
      height={entry.logo.height}
      loading="lazy"
      display="block"
      flexShrink={0}
      className={
        entry.logo.colour
          ? "rounded-7 object-contain ring-1"
          : "rounded-7 object-contain ring-1 filter-logo-mono"
      }
      style={{ width: entry.logo.width, height: entry.logo.height }}
    />
  );
  return (
    <Stack
      as="span"
      display="inline-flex"
      direction={{ "max-phone": "col" }}
      align={{ base: "center", "max-phone": "start" }}
      gap={{ base: 12, "max-phone": 8 }}
    >
      {img}
      {title}
    </Stack>
  );
}

function EntryItem({ entry, compact }: { entry: Entry; compact?: boolean }) {
  /* With a proof figure, the teaser's link segment (Cinema's Code)
     leaves the sentence and anchors the bottom of the text column
     (review79): poster and text share top and bottom edges instead
     of the teaser ending halfway down the poster. The trailing
     full stop that followed the link goes with it. */
  const hasFigure = Boolean(entry.image && entry.href);
  const teaserSegments = hasFigure
    ? entry.teaser.filter(
        (segment) => !segment.href && segment.text.trim() !== ".",
      )
    : entry.teaser;
  const figureLinkSegments = hasFigure
    ? entry.teaser.filter((segment) => segment.href)
    : [];
  const figure =
    entry.image && entry.href ? (
      /* The figure is proof and a mouse route to the same URL as
         the title, but never a second tab stop or AT link: the
         duplicate link is tabindex=-1 + aria-hidden and the image
         alt is empty inside it (round-3 review). The caption
         stays plain text outside the link. The poster sits left
         at its declared 104px, text top-aligned with it
         (review87). */
      <Box
        as="figure"
        col={1}
        row={1}
        m={0}
        w={{ base: "entry-figure-fit", "max-phone": "entry-figure-fit-phone" }}
      >
        <Typography
          as="a"
          preset="linkPlain"
          display="block"
          className="entry-figure-link"
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Box
            as="span"
            display="block"
            className="aspect-entry-figure overflow-hidden rounded-none border border-border-subtle"
          >
            <Box
              as="img"
              src={entry.image.src}
              alt=""
              width={entry.image.width}
              height={entry.image.height}
              loading="lazy"
              display="block"
              h="full"
              w="full"
              className="transform-scale-zoom object-cover filter-cover dark:filter-cover-dark"
            />
          </Box>
        </Typography>
        <Typography as="figcaption" preset="figureCaption" mt={8}>
          {entry.image.caption}
        </Typography>
      </Box>
    ) : null;

  const titleRole = compact
    ? entry.href
      ? "entryTitleCompactLinkedBlock"
      : "entryTitleCompactBlock"
    : entry.href
      ? "entryTitleLinkedBlock"
      : "entryTitleBlock";

  return (
    <Box
      as="li"
      {...(figure ? FIGURE_ROW : undefined)}
      py={compact ? { base: 16, "max-phone": 8 } : 16}
      className={cx(
        "entry border-0 border-t border-dotted border-border-subtle transition-border-top-color duration-ledger ease-out first:border-t-0",
        entry.href &&
          "group/entry hover:border-t-border-hover focus-within:border-t-border-hover",
        compact && "nth-2:border-t-0 max-phone:nth-2:border-t",
      )}
    >
      <Box {...(figure ? TEXT_COLUMN : undefined)}>
        <Typography
          as="h3"
          preset={titleRole}
          mb={compact ? { base: 8, "max-phone": 4 } : 8}
          className={
            entry.href
              ? "transition-nudge duration-ledger ease-out group-hover/entry:nudge-entry group-focus-within/entry:nudge-entry motion-reduce:group-hover/entry:transform-none motion-reduce:group-focus-within/entry:transform-none"
              : undefined
          }
        >
          {entry.href ? (
            <ExternalLink
              preset="entryLink"
              href={entry.href}
              display="inline-block"
              my={compact ? "-12" : "-8"}
              py={compact ? 12 : 8}
              className="transition-link duration-ledger ease-out"
            >
              <EntryTitle entry={entry} compact={compact} linked />
            </ExternalLink>
          ) : (
            <EntryTitle entry={entry} compact={compact} />
          )}
        </Typography>
        {entry.meta ? (
          <Typography as="p" preset="metaBlock" mb={8}>
            {/* Segments stay whole (review87): Plannix's role line
                fits 390px, and at 320px wraps between segments,
                never after the comma. */}
            {entry.meta.split(" · ").map((segment, i) => (
              <span key={segment}>
                {i > 0 ? " · " : null}
                <Typography preset="metaLabel" as="span">
                  {segment}
                </Typography>
              </span>
            ))}
          </Typography>
        ) : null}
        <Typography
          as="p"
          preset={compact ? "teaserBlock" : "secondaryFlow"}
          maxW="measure"
        >
          <Typography preset={compact ? "teaser" : "intro"} as="span">
            <Segments segments={teaserSegments} />
          </Typography>
        </Typography>
        {figureLinkSegments.length > 0 ? (
          <Typography as="p" preset="figureLinkBlock" pt={8}>
            <Segments segments={figureLinkSegments} tall />
          </Typography>
        ) : null}
      </Box>
      {figure}
    </Box>
  );
}

/**
 * Projects and Notes, separated (Leonardo, 12 Dec 2026). No entry
 * numbers, no per-entry labels: the section heading and, for
 * Projects, the mono group heading (product / AI) already say what
 * each entry is — the triple label was decoration. Linked entries
 * carry the ↗ signal to their specific artifact. Notes render
 * compact (smaller titles, two-column grid, no link affordance),
 * with no intro line over the section (Leonardo, 17 Dec 2026); the
 * italic secondary titles still never read like linked titles.
 * The AI group is the single 96 Toolkit entry, title linking to
 * the wiki, GitHub linked in the body (Leonardo, 16 Dec 2026).
 */
export function EntrySection({
  id,
  heading,
  intro,
  entries,
  groups,
  compact = false,
  layout,
}: {
  id: string;
  heading: string;
  intro?: string;
  entries?: Entry[];
  groups?: EntryGroup[];
  compact?: boolean;
  layout?: LayoutProps;
}) {
  return (
    <Section id={id} heading={heading} layout={layout}>
      {intro ? (
        <Typography as="p" preset="secondaryFlow" mb={16} maxW="measure">
          <Typography preset="intro" as="span">
            {intro}
          </Typography>
        </Typography>
      ) : null}
      {groups ? (
        groups.map(
          ({
            group,
            intro: groupIntro,
            compact: groupCompact,
            lead: groupLead,
            entries: groupEntries,
          }) => (
            <Box key={group} mt={{ base: 28, "first-of-type": 8 }}>
              <Typography as="h3" preset="secondaryFlow" mb={2}>
                <Typography preset="groupLabel" as="span">
                  {group}
                </Typography>
              </Typography>
              {groupIntro ? (
                <Typography as="p" preset="secondaryFlow" mb={8} maxW="measure">
                  <Segments segments={groupIntro} />
                </Typography>
              ) : null}
              {groupLead ? (
                <ol>
                  <EntryItem entry={groupLead} />
                </ol>
              ) : null}
              <Box as="ol" {...(groupCompact ? HALVES : undefined)}>
                {groupEntries.map((entry) => (
                  <EntryItem
                    key={entry.title}
                    entry={entry}
                    compact={groupCompact}
                  />
                ))}
              </Box>
            </Box>
          ),
        )
      ) : (
        <Box as="ol" {...(compact ? HALVES : undefined)}>
          {(entries ?? []).map((entry) => (
            <EntryItem key={entry.title} entry={entry} compact={compact} />
          ))}
        </Box>
      )}
    </Section>
  );
}
