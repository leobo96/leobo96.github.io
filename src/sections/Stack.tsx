import { ExternalLink } from "../components/ExternalLink";
import { EXT_ICON } from "../components/extIcon";
import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";
import { markVars } from "../stackMarks";

const cx = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(" ");

const GRID_BY_COUNT = (count: number) =>
  count === 1
    ? "grid-cols-fill gap-x-40"
    : count === 3
      ? "grid-cols-thirds gap-x-28 max-phone:grid-cols-halves"
      : "grid-cols-halves gap-x-40";

const STACK_NAME =
  "inline-block font-mono underline-offset-link text-14 tracking-40 text-text-primary transition-move-color duration-ledger ease-out group-hover/stack:nudge-stack group-focus-within/stack:nudge-stack motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none max-phone:self-center max-phone:text-13 max-phone:tracking-10 max-phone:area-name";
const STACK_NAME_STATIC = `${STACK_NAME} mb-hairline-nudge pt-2 no-underline`;
const STACK_NAME_LINK = `${STACK_NAME} -my-12 min-w-size-44 justify-self-start py-12 pr-8 pl-0 underline decoration-accent-primary underline-thickness-hairline hover:text-accent-text-small group-hover/stack:text-accent-text-small max-phone:whitespace-nowrap tiny:min-w-size-0 tiny:whitespace-normal`;
const STACK_LINE =
  "leading-140 text-pretty text-text-secondary max-phone:area-line";
const STACK_LINK =
  "grid min-h-size-44 grid-cols-stack-link items-start gap-12 text-inherit no-underline max-phone:grid-cols-stack-link-phone max-phone:gap-x-8 max-phone:gap-y-2 max-phone:areas-stack-phone";
const STACK_MARK =
  "inline-flex h-size-36 w-size-36 items-center justify-center rounded-9 bg-mark-tile ring-1 ring-mark-ring max-phone:h-size-30 max-phone:w-size-30 max-phone:rounded-button max-phone:mark-scale-compact max-phone:area-mark";
const MARK_IMG =
  "mark-size object-contain opacity-mark filter-mark transition-fade-move duration-ledger ease-out group-hover/stack:transform-scale-lift group-hover/stack:opacity-mark-lit group-focus-within/stack:transform-scale-lift group-focus-within/stack:opacity-mark-lit motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none dark:opacity-mark-dark dark:filter-mark-dark dark:group-hover/stack:opacity-mark-dark-lit dark:group-focus-within/stack:opacity-mark-dark-lit";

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
export function Stack() {
  const { STACK, STACK_INTRO, STACK_INVENTORY } = useContent();
  return (
    <Section id="stack" heading="Stack">
      <p className="mb-16 max-w-measure text-text-secondary">
        <Typography preset="intro" as="span">
          {STACK_INTRO}
        </Typography>
      </p>
      {STACK.map((group) => (
        <div key={group.category} className="mt-28 max-phone:mt-16">
          <h3 className="mb-2 border-0 border-b border-dotted border-border-subtle pb-8 font-mono text-13 font-normal tracking-120 text-text-secondary uppercase">
            <Typography preset="groupLabel" as="span">
              {group.category}
            </Typography>
          </h3>
          <ul
            className={cx(
              "grid list-none rail-compact:gap-x-32 max-phone:gap-x-20",
              GRID_BY_COUNT(group.tools.length),
            )}
          >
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
                  <div className={STACK_LINK}>
                    <span className={STACK_MARK} aria-hidden="true">
                      <img
                        src={tool.logo}
                        alt=""
                        width={26}
                        height={26}
                        loading="lazy"
                        className={MARK_IMG}
                        style={markVars(tool.logo)}
                      />
                    </span>
                    <span className="grid max-phone:contents">
                      {tool.href ? (
                        <ExternalLink
                          className={STACK_NAME_LINK}
                          href={tool.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Typography preset="stackName" as="span">
                            {tool.name}
                          </Typography>
                          <span className={EXT_ICON} aria-hidden="true">
                            ↗
                          </span>
                        </ExternalLink>
                      ) : (
                        <span className={STACK_NAME_STATIC}>
                          <Typography preset="stackName" as="span">
                            {tool.name}
                          </Typography>
                        </span>
                      )}
                      <span className={STACK_LINE}>
                        <Typography preset="caption" as="span">
                          {tool.line}
                        </Typography>
                      </span>
                    </span>
                  </div>
                ) : (
                  <div className={STACK_LINK}>
                    <span
                      className={cx(
                        STACK_MARK,
                        "text-text-secondary opacity-mark-muted mark-glyph",
                      )}
                      aria-hidden="true"
                    >
                      {/* Modules + events (review86): two bounded
                          modules, a dotted event path with event
                          dots travelling between them. */}
                      <svg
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
                    <span className="grid max-phone:contents">
                      {/* Middot segment pairs stay whole; the
                          inter-pair middot is its own span so mobile
                          can drop it when pairs stack — no middot
                          dangling at a line end (review86). */}
                      <span className={STACK_NAME_STATIC}>
                        {tool.name
                          .split(" · ")
                          .reduce<string[][]>((pairs, segment, i) => {
                            if (i % 2 === 0) pairs.push([segment]);
                            else pairs[pairs.length - 1].push(segment);
                            return pairs;
                          }, [])
                          .map((pair, i) => (
                            <span key={pair.join("-")} className="max-phone:block">
                              {i > 0 ? (
                                <span className="max-phone:hidden"> · </span>
                              ) : null}
                              <Typography preset="stackName" as="span">
                                {pair.join(" · ")}
                              </Typography>
                            </span>
                          ))}
                      </span>
                      <span className={STACK_LINE}>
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

      <details
        className="group/details mt-40 border-0 border-t border-dotted border-border-subtle"
        open
      >
        <summary className="group/sum flex min-h-size-44 cursor-pointer list-none items-center justify-between gap-16 py-8 details-marker-hidden">
          <span className="text-text-secondary group-hover/sum:text-text-primary">
            <Typography preset="inventoryTitle" as="span">
              The rest of the inventory
            </Typography>
          </span>
          <span
            className="inline-flex items-center gap-8 font-mono text-13 tracking-80 whitespace-nowrap text-accent-text-small uppercase print:hidden"
            aria-hidden="true"
          >
            <span className="group-open/details:hidden">Show all</span>
            <span className="hidden group-open/details:inline">Hide</span>
            {/* One signal (review86 V06): the word alone, no chevron. */}
          </span>
        </summary>
        <div className="stack-inventory">
          {STACK_INVENTORY.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-inventory gap-20 border-0 border-t border-dotted border-border-subtle py-12 max-phone:grid-cols-fill max-phone:gap-8 max-phone:py-16"
            >
              <h4 className="mx-0 mt-4 mb-0 whitespace-nowrap text-text-secondary">
                <Typography preset="groupLabel" as="span">
                  {group.category}
                </Typography>
              </h4>
              <ul className="flex flex-wrap items-center gap-8">
                {group.tools.map((tool, i) => (
                  <li
                    key={tool.name}
                    className="inline-flex items-center gap-8 font-mono text-13 leading-135 whitespace-nowrap text-text-primary"
                  >
                    {/* Middot separator (review91 V04): the plain
                        list reads as one ledger line, not floating
                        words. Decorative (aria-hidden — the list
                        already says it); CSS drops it where rows
                        wrap, so it never dangles at a line start. */}
                    {i > 0 ? (
                      <span
                        className="text-text-secondary inventory-compact:hidden"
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
          ))}
        </div>
      </details>
    </Section>
  );
}
