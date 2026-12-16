import { ExternalLink } from "../components/ExternalLink";
import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import type { Entry, EntryGroup, Segment } from "../content";

function Segments({ segments }: { segments: Segment[] }) {
  return (
    <>
      {segments.map((segment, i) =>
        segment.href ? (
          <ExternalLink
            key={i}
            className="entry-inline-link"
            href={segment.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Typography
              size="entryLine"
              weight="regular"
              colorScheme="secondary"
              as="span"
            >
              {segment.text}
            </Typography>
            <span className="ext-icon" aria-hidden="true">
              ↗
            </span>
          </ExternalLink>
        ) : (
          <Typography
            size="entryLine"
            weight="regular"
            colorScheme="secondary"
            as="span"
            key={i}
          >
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
      <figure className="entry-figure">
        <a
          className="entry-figure-link"
          href={entry.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <span className="entry-figure-frame">
            <img
              src={entry.image.src}
              alt=""
              width={entry.image.width}
              height={entry.image.height}
              loading="lazy"
            />
          </span>
        </a>
        <figcaption>{entry.image.caption}</figcaption>
      </figure>
    ) : null;

  return (
    <li
      className={[
        "entry",
        entry.href ? "entry-linked" : "entry-unpublished",
        compact ? "entry-compact" : "",
        figure ? "entry-with-figure" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="entry-body">
        <h3 className="entry-title">
          {entry.href ? (
            <ExternalLink
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Typography
                size="entryTitle"
                weight="bold"
                colorScheme="primary"
                as="span"
              >
                {entry.title}
              </Typography>
              <span className="ext-icon" aria-hidden="true">
                ↗
              </span>
            </ExternalLink>
          ) : (
            <Typography
              size="entryTitle"
              weight="bold"
              colorScheme="primary"
              as="span"
            >
              {entry.title}
            </Typography>
          )}
        </h3>
        {entry.meta ? (
          <p className="entry-meta">
            {/* Segments stay whole (review87): Plannix's role line
                fits 390px, and at 320px wraps between segments,
                never after the comma. */}
            {entry.meta.split(" · ").map((segment, i) => (
              <span key={segment}>
                {i > 0 ? " · " : null}
                <Typography size="label" colorScheme="secondary" as="span">
                  {segment}
                </Typography>
              </span>
            ))}
          </p>
        ) : null}
        <p className="entry-teaser">
          <Segments segments={teaserSegments} />
        </p>
        {figureLinkSegments.length > 0 ? (
          <p className="entry-figure-code">
            <Segments segments={figureLinkSegments} />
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
}: {
  id: string;
  heading: string;
  intro?: string;
  entries?: Entry[];
  groups?: EntryGroup[];
  compact?: boolean;
}) {
  return (
    <Section id={id} heading={heading}>
      {intro ? (
        <p className="entries-intro">
          <Typography
            preset="entryLine"
            weight="regular"
            colorScheme="secondary"
            as="span"
          >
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
            <div key={group} className="entry-group">
              <h3 className="entry-group-heading">
                <Typography size="label" colorScheme="secondary" as="span">
                  {group}
                </Typography>
              </h3>
              {groupIntro ? (
                <p className="entry-group-intro">
                  <Segments segments={groupIntro} />
                </p>
              ) : null}
              <ol
                className={groupCompact ? "entries entries-compact" : "entries"}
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
        <ol className={compact ? "entries entries-compact" : "entries"}>
          {(entries ?? []).map((entry) => (
            <EntryItem key={entry.title} entry={entry} compact={compact} />
          ))}
        </ol>
      )}
    </Section>
  );
}
