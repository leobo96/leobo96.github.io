import { type ReactNode } from "react";
import { cx, tv } from "tailwind-variants/lite";
import { ExternalLink } from "@leobo96/design-system/src/components/ExternalLink";
import { Section } from "@leobo96/design-system";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import { useContent } from "#/modules/_shared/ui/layout/useContent";
import { markVars } from "#/modules/_shared/lib/stack-marks";
import { RevealList } from "@leobo96/design-system";

/* Tool columns by count: one wide, three thirds (halves on a phone), else halves. */
const TOOL_LIST =
  "grid grid-cols-list grid-cols-fill gap-x-28 md:grid-cols-halves xl:grid-cols-thirds";
/* A lone entry takes the whole row instead of a third of it. */
const TOOL_ALONE = "grid grid-cols-list grid-cols-fill";

/* One tool: the row is the hover group; the link grid inside it holds the mark and
   the name column. */
const STACK_LINK =
  "grid min-h-size-44 grid-cols-stack-link items-start gap-12 max-phone:grid-cols-stack-link-phone max-phone:areas-stack-phone max-phone:gap-x-8 max-phone:gap-y-2";
const NAME_COLUMN = "grid max-phone:contents";
/* The mark, outside in: the tile box (size, grid area), the tile look, the centring
   row, the image grade (opacity, filter, hover), the image. */
const MARK_BOX =
  "inline-grid h-size-36 w-size-36 max-phone:h-size-30 max-phone:w-size-30 max-phone:area-mark max-phone:mark-scale-compact";
const markTile = tv({
  base: "",
  variants: { glyph: { true: "opacity-mark-muted" } },
});
const markRow = tv({
  base: "flex h-full w-full items-center justify-center",
  variants: { glyph: { true: "mark-glyph" } },
});
const MARK_GRADE =
  "opacity-mark filter-mark transition-fade-move duration-ledger ease-out group-hover/stack:transform-scale-lift group-hover/stack:opacity-mark-lit group-focus-within/stack:transform-scale-lift group-focus-within/stack:opacity-mark-lit motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none dark:opacity-mark-dark dark:filter-mark-dark dark:group-hover/stack:opacity-mark-dark-lit dark:group-focus-within/stack:opacity-mark-dark-lit";
/* The name: a slot in the name column (placement), the nudge with the row's hover
   (look), then the name element itself (its hit box and role). */
const nameSlot = tv({
  base: "grid max-phone:area-name max-phone:self-center",
  variants: { link: { true: "justify-self-start" } },
});
const NAME_NUDGE =
  "type-stack-name transition-move-color duration-ledger ease-out group-hover/stack:nudge-stack group-focus-within/stack:nudge-stack motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none";
const INVENTORY_ROW = "border-0 border-t border-dotted border-border-subtle";
const INVENTORY_GRID =
  "grid grid-cols-inventory gap-20 py-12 max-phone:grid-cols-fill max-phone:gap-8 max-phone:py-16";

function NameSlot({ link, children }: { link?: boolean; children: ReactNode }) {
  return (
    <span className={nameSlot({ link })}>
      <span className={NAME_NUDGE}>{children}</span>
    </span>
  );
}

/**
 * Preferred stack by category on the page; the full inventory in
 * a native <details>, open by default (Leonardo, 15 Dec 2026:
 * not collapsed; the toggle stays). Native
 * disclosure = keyboard/AT accessible and fully usable without JS;
 * the complete stack stays one activation away. Official marks
 * rendered monochrome (DESIGN.md, The Monochrome Marks Rule) in
 * optical classes by area/shape — solid boxes shrink, wide marks
 * get width, small glyphs enlarge — with tone (opacity/filter,
 * keyed by data-mark) normalised per brand, screenshot-checked in
 * both themes (review-90). Favourites keep one dry line, the
 * inventory stays compact and text-only.
 */
export function Tools() {
  const { STACK, STACK_INTRO, STACK_INVENTORY } = useContent();
  return (
    <Section id="stack" heading="Stack">
      <p className={cx("mb-32 max-w-measure")}>
        <Typography preset="body" as="span">
          {STACK_INTRO}
        </Typography>
      </p>
      {STACK.map((group) => (
        <div
          key={group.category}
          className="border-0 border-t border-dotted border-border-subtle"
        >
          <div className="grid grid-cols-inventory gap-x-20 gap-y-16 py-32 max-lg:grid-cols-fill">
            <h3 className="m-0 pt-8">
              <Typography
                preset="small"
                fontVariant="mono"
                uppercase
                spaced
                tone="secondary"
                as="span"
              >
                {group.category}
              </Typography>
            </h3>
            <div className="bare-stack-items">
              <div
                className={group.tools.length === 1 ? TOOL_ALONE : TOOL_LIST}
              >
                <RevealList>
                  {group.tools.map((tool) => (
                    <RevealList.Item key={tool.name} stack>
                      {tool.logo ? (
                        /* Only the name is the link (underlined, with ↗);
                     the mark is not a silent second target. The name
                     link keeps a >=44px hit box via padding. */
                        <div className={cx(STACK_LINK)}>
                          <span className={MARK_BOX} aria-hidden="true">
                            <span className={markTile()}>
                              <span className={markRow()}>
                                <span
                                  className={MARK_GRADE}
                                  style={markVars(tool.logo)}
                                >
                                  <img
                                    className="block mark-size object-contain"
                                    src={tool.logo}
                                    alt=""
                                    width={26}
                                    height={26}
                                    loading="lazy"
                                  />
                                </span>
                              </span>
                            </span>
                          </span>
                          <span className={NAME_COLUMN}>
                            {tool.href ? (
                              <NameSlot link>
                                <ExternalLink
                                  href={tool.href}
                                  className="block -my-12 min-w-size-44 py-12 pr-8 pl-0 tiny:min-w-size-0 font-mono underline-offset-link text-regular tracking-40 text-text-primary max-phone:text-small max-phone:tracking-10 underline decoration-accent-primary underline-thickness-hairline hover:text-accent-text-small group-hover/stack:text-accent-text-small whitespace-nowrap tiny:whitespace-normal"
                                >
                                  <Typography
                                    preset="label"
                                    fontVariant="mono"
                                    as="span"
                                  >
                                    {tool.name}
                                  </Typography>
                                  <span
                                    className="inline-block align-icon font-mono text-regular leading-none tracking-0 icon-lead no-underline"
                                    aria-hidden="true"
                                  >
                                    ↗
                                  </span>
                                </ExternalLink>
                              </NameSlot>
                            ) : (
                              <NameSlot>
                                <span className="flex">
                                  <Typography
                                    preset="label"
                                    fontVariant="mono"
                                    as="span"
                                  >
                                    {tool.name}
                                  </Typography>
                                </span>
                              </NameSlot>
                            )}
                            <span className={cx("flex max-phone:area-line")}>
                              <span className="type-stack-line">
                                {tool.line}
                              </span>
                            </span>
                          </span>
                        </div>
                      ) : (
                        <div className={cx(STACK_LINK)}>
                          <span className={MARK_BOX} aria-hidden="true">
                            {group.category === "Architecture" ? (
                              <span className={markTile({ glyph: true })}>
                                <span className={cx(markRow({ glyph: true }))}>
                                  {/* Modules + events (review86): two bounded
                              modules, a dotted event path with event
                              dots travelling between them. */}
                                  <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    width="29"
                                    height="29"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    focusable="false"
                                  >
                                    <rect
                                      x="2.5"
                                      y="3.5"
                                      width="8"
                                      height="7"
                                    />
                                    <rect
                                      x="13.5"
                                      y="13.5"
                                      width="8"
                                      height="7"
                                    />
                                    <path
                                      d="M10.5 7h4a3 3 0 0 1 3 3v3.5M13.5 17h-4a3 3 0 0 1-3-3v-3.5"
                                      strokeDasharray="0.1 3"
                                      strokeWidth="2.2"
                                    />
                                    <circle
                                      cx="14.5"
                                      cy="7"
                                      r="1.15"
                                      fill="currentColor"
                                      stroke="none"
                                    />
                                    <circle
                                      cx="9.5"
                                      cy="17"
                                      r="1.15"
                                      fill="currentColor"
                                      stroke="none"
                                    />
                                  </svg>
                                </span>
                              </span>
                            ) : (
                              <span className={markTile({ glyph: true })}>
                                <span className={markRow({ glyph: true })}>
                                  {/* Objectives and key results: a target. */}
                                  <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    width="29"
                                    height="29"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    focusable="false"
                                  >
                                    <circle cx="12" cy="12" r="9" />
                                    <circle cx="12" cy="12" r="5" />
                                    <circle
                                      cx="12"
                                      cy="12"
                                      r="1.5"
                                      fill="currentColor"
                                    />
                                  </svg>
                                </span>
                              </span>
                            )}
                          </span>
                          <span className={NAME_COLUMN}>
                            {/* Middot segment pairs stay whole; the
                          inter-pair middot is its own span so mobile
                          can drop it when pairs stack — no middot
                          dangling at a line end (review86). */}
                            <NameSlot>
                              <span
                                className={cx(
                                  "flex flex-wrap max-phone:flex-col",
                                )}
                              >
                                {tool.name
                                  .split(" · ")
                                  .reduce<string[][]>((pairs, segment, i) => {
                                    if (i % 2 === 0) pairs.push([segment]);
                                    else pairs[pairs.length - 1].push(segment);
                                    return pairs;
                                  }, [])
                                  .map((pair, i) => (
                                    <span
                                      className="max-phone:block"
                                      key={pair.join("-")}
                                    >
                                      {i > 0 ? (
                                        <span className="max-phone:hidden">
                                          {" · "}
                                        </span>
                                      ) : null}
                                      <Typography
                                        preset="label"
                                        fontVariant="mono"
                                        as="span"
                                      >
                                        {pair.join(" · ")}
                                      </Typography>
                                    </span>
                                  ))}
                              </span>
                            </NameSlot>
                            <span className={cx("flex max-phone:area-line")}>
                              <span className="type-stack-line">
                                {tool.line}
                              </span>
                            </span>
                          </span>
                        </div>
                      )}
                    </RevealList.Item>
                  ))}
                </RevealList>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="mt-40">
        <details
          className="group/details border-0 border-t border-dotted border-border-subtle"
          open
        >
          {/* The summary's label is the Typography text inside it. */}
          {/* oxlint-disable-next-line jsx-a11y/control-has-associated-label */}
          <summary className="group/sum cursor-pointer list-none details-marker-hidden">
            <span className="flex min-h-size-44 items-center justify-between gap-16 py-8">
              <Typography preset="jobTitle" as="span">
                The rest of the inventory
              </Typography>
              <span
                className={cx("inline-flex items-center gap-8 print:hidden")}
                aria-hidden="true"
              >
                <span className="group-open/details:hidden">
                  <Typography
                    preset="small"
                    fontVariant="mono"
                    uppercase
                    spaced
                    tone="secondary"
                    as="span"
                  >
                    Show all
                  </Typography>
                </span>
                <span className="hidden group-open/details:inline">
                  <Typography
                    preset="small"
                    fontVariant="mono"
                    uppercase
                    spaced
                    tone="secondary"
                    as="span"
                  >
                    Hide
                  </Typography>
                </span>
                {/* One signal (review86 V06): the word alone, no chevron. */}
              </span>
            </span>
          </summary>
          <div className="stack-inventory">
            {STACK_INVENTORY.map((group) => (
              <div key={group.category} className={INVENTORY_ROW}>
                <div className={INVENTORY_GRID}>
                  <h4 className={cx("mx-0 mt-4 mb-0")}>
                    <Typography preset="label" fontVariant="mono" as="span">
                      {group.category}
                    </Typography>
                  </h4>
                  <ul className="flex flex-wrap items-center gap-x-20 gap-y-8">
                    {group.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className={cx("inline-flex items-center gap-8")}
                      >
                        <span>
                          <Typography
                            preset="regular"
                            fontVariant="mono"
                            tone="secondary"
                            as="span"
                          >
                            {tool.name}
                          </Typography>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </details>
      </div>
    </Section>
  );
}
