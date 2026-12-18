import { type ReactNode } from "react";
import { cx, tv } from "tailwind-variants/lite";
import { ExternalLink } from "@leobo96/design-system/src/components/ExternalLink";
import { Icon } from "@leobo96/design-system/src/components/Icon";
import { Section } from "#/modules/_shared/ui/section/Section";
import {
  Typography,
  typeRole,
} from "@leobo96/design-system/src/components/Typography";
import { useContent } from "#/modules/_shared/lib/content/useContent";
import { markVars } from "#/modules/_shared/lib/stack-marks";

/* Tool columns by count: one wide, three thirds (halves on a phone), else halves. */
const toolList = tv({
  base: "grid rail-compact:gap-x-32 max-phone:gap-x-20",
  variants: {
    count: {
      one: "grid-cols-fill gap-x-40",
      three: "grid-cols-thirds gap-x-28 max-phone:grid-cols-halves",
      many: "grid-cols-halves gap-x-40",
    },
  },
});
const toolCount = (n: number) => (n === 1 ? "one" : n === 3 ? "three" : "many");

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
  base: "rounded-9 bg-mark-tile ring-1 ring-mark-ring max-phone:rounded-button",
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
  "transition-move-color duration-ledger ease-out group-hover/stack:nudge-stack group-focus-within/stack:nudge-stack motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none";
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
      <p className={cx("mb-16 max-w-measure", typeRole("secondaryFlow"))}>
        <Typography preset="intro" as="span">
          {STACK_INTRO}
        </Typography>
      </p>
      {STACK.map((group) => (
        <div key={group.category} className="mt-28 max-phone:mt-16">
          <div className="mb-2">
            <h3
              className={cx(
                "border-0 border-b border-dotted border-border-subtle",
                typeRole("stackGroupBlock"),
              )}
            >
              <span className="block pb-8">
                <Typography preset="groupLabel" as="span">
                  {group.category}
                </Typography>
              </span>
            </h3>
          </div>
          <ul className={toolList({ count: toolCount(group.tools.length) })}>
            {group.tools.map((tool) => (
              <li
                key={tool.name}
                className={cx(
                  "stack-item group/stack py-12 max-phone:py-8",
                  group.tools.length === 3 && "max-phone:last:col-span-full",
                )}
              >
                {tool.logo ? (
                  /* Only the name is the link (underlined, with ↗);
                     the mark is not a silent second target. The name
                     link keeps a >=44px hit box via padding. */
                  <div className={cx(STACK_LINK, typeRole("linkBlock"))}>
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
                            className={cx(
                              "block -my-12 min-w-size-44 py-12 pr-8 pl-0 tiny:min-w-size-0",
                              typeRole("stackNameLinkBlock"),
                            )}
                            href={tool.href}
                          >
                            <Typography preset="stackName" as="span">
                              {tool.name}
                            </Typography>
                            <Icon id="external" />
                          </ExternalLink>
                        </NameSlot>
                      ) : (
                        <NameSlot>
                          <span
                            className={cx(
                              "block mb-2 pt-2",
                              typeRole("stackNameStaticBlock"),
                            )}
                          >
                            <Typography preset="stackName" as="span">
                              {tool.name}
                            </Typography>
                          </span>
                        </NameSlot>
                      )}
                      <span
                        className={cx(
                          "max-phone:area-line",
                          typeRole("stackLineBlock"),
                        )}
                      >
                        <Typography preset="caption" as="span">
                          {tool.line}
                        </Typography>
                      </span>
                    </span>
                  </div>
                ) : (
                  <div className={cx(STACK_LINK, typeRole("linkBlock"))}>
                    <span className={MARK_BOX} aria-hidden="true">
                      <span className={markTile({ glyph: true })}>
                        <span
                          className={cx(
                            markRow({ glyph: true }),
                            typeRole("secondaryFlow"),
                          )}
                        >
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
                            <rect x="2.5" y="3.5" width="8" height="7" />
                            <rect x="13.5" y="13.5" width="8" height="7" />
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
                    </span>
                    <span className={NAME_COLUMN}>
                      {/* Middot segment pairs stay whole; the
                          inter-pair middot is its own span so mobile
                          can drop it when pairs stack — no middot
                          dangling at a line end (review86). */}
                      <NameSlot>
                        <span
                          className={cx(
                            "block mb-2 pt-2",
                            typeRole("stackNameStaticBlock"),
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
                                <Typography preset="stackName" as="span">
                                  {pair.join(" · ")}
                                </Typography>
                              </span>
                            ))}
                        </span>
                      </NameSlot>
                      <span
                        className={cx(
                          "max-phone:area-line",
                          typeRole("stackLineBlock"),
                        )}
                      >
                        <Typography preset="caption" as="span">
                          {tool.line}
                        </Typography>
                      </span>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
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
              <Typography preset="inventoryTitleBlock" as="span">
                <Typography preset="inventoryTitle" as="span">
                  The rest of the inventory
                </Typography>
              </Typography>
              <span
                className={cx(
                  "inline-flex items-center gap-8 print:hidden",
                  typeRole("inventoryToggleBlock"),
                )}
                aria-hidden="true"
              >
                <span className="group-open/details:hidden">Show all</span>
                <span className="hidden group-open/details:inline">Hide</span>
                {/* One signal (review86 V06): the word alone, no chevron. */}
              </span>
            </span>
          </summary>
          <div className="stack-inventory">
            {STACK_INVENTORY.map((group) => (
              <div key={group.category} className={INVENTORY_ROW}>
                <div className={INVENTORY_GRID}>
                  <h4
                    className={cx(
                      "mx-0 mt-4 mb-0",
                      typeRole("inventoryLabelBlock"),
                    )}
                  >
                    <Typography preset="groupLabel" as="span">
                      {group.category}
                    </Typography>
                  </h4>
                  <ul className="flex flex-wrap items-center gap-8">
                    {group.tools.map((tool, i) => (
                      <li
                        key={tool.name}
                        className={cx(
                          "inline-flex items-center gap-8",
                          typeRole("inventoryItemBlock"),
                        )}
                      >
                        {/* Middot separator (review91 V04): the plain
                            list reads as one ledger line, not floating
                            words. Decorative (aria-hidden — the list
                            already says it); CSS drops it where rows
                            wrap, so it never dangles at a line start. */}
                        {i > 0 ? (
                          <span
                            className={cx(
                              "inventory-compact:hidden",
                              typeRole("secondaryFlow"),
                            )}
                            aria-hidden="true"
                          >
                            ·
                          </span>
                        ) : null}
                        <span>
                          <Typography preset="inventoryTool" as="span">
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
