import { ExternalLink } from "../components/ExternalLink";
import { EXT_ICON } from "../components/extIcon";
import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import type { Entry, EntryGroup, Segment } from "../content";

const cx = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(" ");

/* Inline links grow a >=44px hit box with padding; the negative margin
   keeps the line rhythm where it was. */
const INLINE_LINK =
  "inline-block -mx-4 -my-8 px-4 py-8 transition-colors duration-[180ms] ease-out";
const INLINE_LINK_TALL = "-my-12 py-12";

function Segments({ segments, tall }: { segments: Segment[]; tall?: boolean }) {
  return (
    <>
      {segments.map((segment, i) =>
        segment.href ? (
          <ExternalLink
            key={i}
            className={cx(INLINE_LINK, tall && INLINE_LINK_TALL)}
            href={segment.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Typography preset="inlineLink" as="span">
              {segment.text}
            </Typography>
            <span
              className={`${EXT_ICON} group-hover/entry:text-accent-text-small group-focus-within/entry:text-accent-text-small`}
              aria-hidden="true"
            >
              ↗
            </span>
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
      <figure className="col-1 row-1 m-0 w-[min(104px,100%)] max-phone:w-[min(92px,100%)]">
        <a
          className="entry-figure-link block no-underline"
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <span className="block aspect-[184/276] overflow-hidden rounded-none border border-border-subtle">
            <img
              src={entry.image.src}
              alt=""
              width={entry.image.width}
              height={entry.image.height}
              loading="lazy"
              className="block h-full w-full [transform:scale(1.04)] object-cover [filter:saturate(0.55)_sepia(0.16)_contrast(0.97)_brightness(0.995)] dark:[filter:saturate(0.28)_sepia(0.02)_contrast(0.98)_brightness(0.78)]"
            />
          </span>
        </a>
        <figcaption className="mt-8 font-mono text-[13px] leading-[1.45] text-text-secondary">
          {entry.image.caption}
        </figcaption>
      </figure>
    ) : null;

  return (
    <li
      className={cx(
        "entry border-0 border-t border-dotted border-border-subtle py-16 transition-[border-top-color] duration-[180ms] ease-out first:border-t-0",
        entry.href &&
          "group/entry hover:border-t-[color-mix(in_oklch,var(--color-text-secondary)_42%,transparent)] focus-within:border-t-[color-mix(in_oklch,var(--color-text-secondary)_42%,transparent)]",
        compact && "nth-2:border-t-0 max-phone:py-8 max-phone:nth-2:border-t",
        figure &&
          "grid grid-cols-[104px_minmax(0,1fr)] items-stretch gap-x-32 max-phone:grid-cols-[92px_minmax(0,1fr)] max-phone:items-start max-phone:gap-x-16",
      )}
    >
      <div
        className={cx(
          figure && "col-2 row-1 flex min-w-0 flex-col justify-between",
        )}
      >
        <h3
          className={cx(
            "mb-8 font-serif leading-[1.25]",
            compact ? "text-[20px] max-phone:mb-4" : "text-[24px]",
            entry.href ? "font-semibold" : "font-normal",
            compact &&
              (entry.href ? "text-text-primary" : "text-text-secondary italic"),
            entry.href &&
              "transition-transform duration-[180ms] ease-out group-hover/entry:[transform:translateX(3px)] group-focus-within/entry:[transform:translateX(3px)] motion-reduce:group-hover/entry:[transform:none] motion-reduce:group-focus-within/entry:[transform:none]",
          )}
        >
          {entry.href ? (
            <ExternalLink
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cx(
                "inline-block -my-8 py-8 text-text-primary decoration-accent-primary decoration-1 transition-colors duration-[180ms] ease-out hover:text-accent-text-small group-focus-within/entry:text-accent-text-small",
                compact && "-my-12 py-12",
              )}
            >
              <Typography
                preset={compact ? "entryTitleCompact" : "entryTitle"}
                as="span"
              >
                {entry.title}
              </Typography>
              <span
                className={`${EXT_ICON} group-hover/entry:text-accent-text-small group-focus-within/entry:text-accent-text-small`}
                aria-hidden="true"
              >
                ↗
              </span>
            </ExternalLink>
          ) : (
            <Typography
              preset={compact ? "entryTitleCompact" : "entryTitle"}
              as="span"
            >
              {entry.title}
            </Typography>
          )}
        </h3>
        {entry.meta ? (
          <p className="mb-8 font-mono text-[13px] tracking-[0.03em] text-text-secondary uppercase">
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
            "max-w-[36em] text-text-secondary",
            compact && "text-[17px] leading-[1.55]",
          )}
        >
          <Typography preset={compact ? "teaser" : "intro"} as="span">
            <Segments segments={teaserSegments} />
          </Typography>
        </p>
        {figureLinkSegments.length > 0 ? (
          <p className="pt-8 font-mono text-[13px] leading-[1.5]">
            <Segments segments={figureLinkSegments} tall />
          </p>
        ) : null}
      </div>
      {figure}
    </li>
  );
}

/**
 * Projects and Notes, separated (Leonardo, 12 Dec 2026). No entry
 * numbers, no per-entry labels: the section heading and, for
 * Projects, the mono group heading (product / AI) already say what
 * each entry is — the triple label was decoration. Linked entries
 * carry the ↗ signal to their specific artifact. Notes render
 * compact (smaller titles, two-column grid, no link affordance):
 * the intro declares the draft state once for the whole section
 * and no per-entry draft marker repeats it (round-4 review); the
 * italic secondary titles still never read like linked plugin
 * titles. The AI plugin group renders compact too — eight
 * plugins, one entry each, without outweighing the product side;
 * its intro links the whole marketplace instead of a generic
 * repo entry.
 */
export function EntrySection({
  id,
  heading,
  intro,
  entries,
  groups,
  compact = false,
  className,
}: {
  id: string;
  heading: string;
  intro?: string;
  entries?: Entry[];
  groups?: EntryGroup[];
  compact?: boolean;
  className?: string;
}) {
  return (
    <Section id={id} heading={heading} className={className}>
      {intro ? (
        <p className="mb-16 max-w-[36em] text-text-secondary">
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
            entries: groupEntries,
          }) => (
            <div key={group} className="mt-28 first-of-type:mt-8">
              <h3 className="mb-2 text-text-secondary">
                <Typography preset="groupLabel" as="span">
                  {group}
                </Typography>
              </h3>
              {groupIntro ? (
                <p className="mb-8 max-w-[36em] text-text-secondary">
                  <Segments segments={groupIntro} />
                </p>
              ) : null}
              <ol
                className={
                  groupCompact
                    ? "grid grid-cols-[1fr_1fr] gap-x-44 rail:[@media(max-width:1100px)]:gap-x-32 max-phone:grid-cols-[minmax(0,1fr)]"
                    : undefined
                }
              >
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
        <ol
          className={
            compact
              ? "grid grid-cols-[1fr_1fr] gap-x-44 rail:[@media(max-width:1100px)]:gap-x-32 max-phone:grid-cols-[minmax(0,1fr)]"
              : undefined
          }
        >
          {(entries ?? []).map((entry) => (
            <EntryItem key={entry.title} entry={entry} compact={compact} />
          ))}
        </ol>
      )}
    </Section>
  );
}
