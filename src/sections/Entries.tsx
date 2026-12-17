import { cx, tv } from "tailwind-variants/lite";
import { EXTERNAL_LINK } from "../components/ExternalLink";
import { ExtIcon } from "../components/ExtIcon";
import { Section, type SectionRhythm } from "../components/Section";
import { Typography, typeRole } from "../components/Typography";
import type { Entry, EntryGroup, Segment } from "../content";

/* An entry row is the look (hairline, hook class, linked state); the div inside it
   is the layout (padding, and the figure grid when there is a poster). `linked` is an
   entry with an href (group hover), `compact` the dense list row. */
const entryRow = tv({
  base: "entry border-0 border-t border-dotted border-border-subtle transition-border-top-color duration-ledger ease-out first:border-t-0",
  variants: {
    linked: {
      true: "group/entry hover:border-t-border-hover focus-within:border-t-border-hover",
    },
    compact: {
      true: "nth-2:border-t-0 max-phone:nth-2:border-t",
    },
  },
});
const entryBody = tv({
  base: "py-16",
  variants: { compact: { true: "max-phone:py-8" } },
});
/* A product entry with a figure: text column beside the poster. */
const FIGURE_ROW =
  "grid grid-cols-entry-figure items-stretch gap-x-32 max-phone:grid-cols-entry-figure-phone max-phone:items-start max-phone:gap-x-16";
const TEXT_COLUMN = "col-2 row-1 flex min-w-size-0 flex-col justify-between";
/* The linked title nudges right with the entry's hover. */
const TITLE_NUDGE =
  "transition-nudge duration-ledger ease-out group-hover/entry:nudge-entry group-focus-within/entry:nudge-entry motion-reduce:group-hover/entry:transform-none motion-reduce:group-focus-within/entry:transform-none";
/* The poster, outside in: the aspect box, the frame, the fill, the grade, the image. */
const POSTER_FRAME = "overflow-hidden rounded-none border border-border-subtle";
const POSTER_GRADE = "transform-scale-zoom filter-cover dark:filter-cover-dark";
/* Product logo: a box that keeps its size, the corners and ring (greyscale unless
   the mark keeps its palette), then the image. */
const logoMark = tv({
  base: "overflow-hidden rounded-7 ring-1",
  variants: { mono: { true: "filter-logo-mono" } },
});
/* Notes and compact groups: two columns. */
const HALVES =
  "grid grid-cols-halves gap-x-44 max-phone:grid-cols-fill rail-compact:gap-x-32";

function Segments({ segments, tall }: { segments: Segment[]; tall?: boolean }) {
  return (
    <>
      {segments.map((segment) =>
        segment.href ? (
          <a
            key={`${segment.href}`}
            className={cx(
              "inline-block -mx-4 px-4",
              tall ? "-my-12 py-12" : "-my-8 py-8",
              typeRole("segmentLink"),
            )}
            {...EXTERNAL_LINK}
            href={segment.href}
          >
            <Typography preset="inlineLink" as="span">
              {segment.text}
            </Typography>
            <ExtIcon entry />
          </a>
        ) : (
          <Typography key={segment.text} preset="inlineLink" as="span">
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
    <span className="grid shrink-0">
      <span className={logoMark({ mono: !entry.logo.colour })}>
        <img
          className="block object-contain"
          src={entry.logo.src}
          alt={entry.logo.alt}
          width={entry.logo.width}
          height={entry.logo.height}
          loading="lazy"
          style={{ width: entry.logo.width, height: entry.logo.height }}
        />
      </span>
    </span>
  );
  return (
    <span className="inline-flex items-center gap-12 max-phone:flex-col max-phone:items-start max-phone:gap-8">
      {img}
      {title}
    </span>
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
      <figure className="col-1 row-1 m-0 w-size-entry-figure-fit max-phone:w-size-entry-figure-fit-phone">
        <a
          className={cx("block entry-figure-link", typeRole("linkPlain"))}
          {...EXTERNAL_LINK}
          href={entry.href}
          tabIndex={-1}
          aria-hidden="true"
        >
          <span className="grid aspect-entry-figure">
            <span className={POSTER_FRAME}>
              <span className="grid h-full w-full">
                <span className={POSTER_GRADE}>
                  <img
                    className="block h-full w-full object-cover"
                    src={entry.image.src}
                    alt=""
                    width={entry.image.width}
                    height={entry.image.height}
                    loading="lazy"
                  />
                </span>
              </span>
            </span>
          </span>
        </a>
        <figcaption className={cx("mt-8", typeRole("figureCaption"))}>
          {entry.image.caption}
        </figcaption>
      </figure>
    ) : null;

  const titleRole = compact
    ? entry.href
      ? "entryTitleCompactLinkedBlock"
      : "entryTitleCompactBlock"
    : entry.href
      ? "entryTitleLinkedBlock"
      : "entryTitleBlock";

  return (
    <li className={entryRow({ linked: Boolean(entry.href), compact })}>
      <div className={cx(entryBody({ compact }), figure && FIGURE_ROW)}>
        <div className={figure ? TEXT_COLUMN : undefined}>
          <div className={compact ? "mb-8 max-phone:mb-4" : "mb-8"}>
            <h3 className={cx(typeRole(titleRole), entry.href && TITLE_NUDGE)}>
              {entry.href ? (
                <a
                  className={cx(
                    "inline-block",
                    compact ? "-my-12 py-12" : "-my-8 py-8",
                    typeRole("entryLink"),
                  )}
                  {...EXTERNAL_LINK}
                  href={entry.href}
                >
                  <EntryTitle entry={entry} compact={compact} linked />
                </a>
              ) : (
                <EntryTitle entry={entry} compact={compact} />
              )}
            </h3>
          </div>
          {entry.meta ? (
            <p className={cx("mb-8", typeRole("metaBlock"))}>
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
            </p>
          ) : null}
          <p
            className={cx(
              "max-w-measure",
              typeRole(compact ? "teaserBlock" : "secondaryFlow"),
            )}
          >
            <Typography preset={compact ? "teaser" : "intro"} as="span">
              <Segments segments={teaserSegments} />
            </Typography>
          </p>
          {figureLinkSegments.length > 0 ? (
            <p className={cx("pt-8", typeRole("figureLinkBlock"))}>
              <Segments segments={figureLinkSegments} tall />
            </p>
          ) : null}
        </div>
        {figure}
      </div>
    </li>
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
  rhythm,
}: {
  id: string;
  heading: string;
  intro?: string;
  entries?: Entry[];
  groups?: EntryGroup[];
  compact?: boolean;
  rhythm?: SectionRhythm;
}) {
  return (
    <Section id={id} heading={heading} rhythm={rhythm}>
      {intro ? (
        <p className={cx("mb-16 max-w-measure", typeRole("secondaryFlow"))}>
          <Typography preset="intro" as="span">
            {intro}
          </Typography>
        </p>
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
            <div key={group} className="mt-28 first-of-type:mt-8">
              <h3 className={cx("mb-2", typeRole("secondaryFlow"))}>
                <Typography preset="groupLabel" as="span">
                  {group}
                </Typography>
              </h3>
              {groupIntro ? (
                <p
                  className={cx(
                    "mb-8 max-w-measure",
                    typeRole("secondaryFlow"),
                  )}
                >
                  <Segments segments={groupIntro} />
                </p>
              ) : null}
              {groupLead ? (
                <ol>
                  <EntryItem entry={groupLead} />
                </ol>
              ) : null}
              <ol className={groupCompact ? HALVES : undefined}>
                {groupEntries.map((entry) => (
                  <EntryItem
                    key={entry.title}
                    entry={entry}
                    compact={groupCompact}
                  />
                ))}
              </ol>
            </div>
          ),
        )
      ) : (
        <ol className={compact ? HALVES : undefined}>
          {(entries ?? []).map((entry) => (
            <EntryItem key={entry.title} entry={entry} compact={compact} />
          ))}
        </ol>
      )}
    </Section>
  );
}
