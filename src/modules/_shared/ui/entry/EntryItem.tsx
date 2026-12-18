import { cx, tv } from "tailwind-variants/lite";
import { ExternalLink } from "@leobo96/design-system/src/components/ExternalLink";
import {
  Typography,
  typeRole,
} from "@leobo96/design-system/src/components/Typography";
import type { Entry } from "#/modules/_shared/lib/content/model";
import { EntryTitle } from "./EntryTitle";
import { Segments } from "./Segments";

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
const FIGURE_ROW =
  "grid grid-cols-entry-figure items-stretch gap-x-32 max-phone:grid-cols-entry-figure-phone max-phone:items-start max-phone:gap-x-16";
const TEXT_COLUMN = "col-2 row-1 flex min-w-size-0 flex-col justify-between";
const TITLE_NUDGE =
  "transition-nudge duration-ledger ease-out group-hover/entry:nudge-entry group-focus-within/entry:nudge-entry motion-reduce:group-hover/entry:transform-none motion-reduce:group-focus-within/entry:transform-none";
const POSTER_FRAME = "overflow-hidden rounded-none border border-border-subtle";
const POSTER_GRADE = "transform-scale-zoom filter-cover dark:filter-cover-dark";

export function EntryItem({
  entry,
  compact,
}: {
  entry: Entry;
  compact?: boolean;
}) {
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
      <figure className="col-1 row-1 m-0 w-size-entry-figure-fit max-phone:w-size-entry-figure-fit-phone">
        <ExternalLink
          className={cx("block entry-figure-link", typeRole("linkPlain"))}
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
        </ExternalLink>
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
                <ExternalLink
                  className={cx(
                    "inline-block",
                    compact ? "-my-12 py-12" : "-my-8 py-8",
                    typeRole("entryLink"),
                  )}
                  href={entry.href}
                >
                  <EntryTitle entry={entry} compact={compact} linked />
                </ExternalLink>
              ) : (
                <EntryTitle entry={entry} compact={compact} />
              )}
            </h3>
          </div>
          {entry.meta ? (
            <p className={cx("mb-8", typeRole("metaBlock"))}>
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
