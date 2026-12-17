import { ExternalLink } from "../components/ExternalLink";
import { ExtIcon } from "../components/ExtIcon";
import { Box, cx, Grid, type LayoutProps } from "../components/layout/index";
import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";
import { markVars } from "../stackMarks";

/* Tool columns by count: one wide, three thirds (halves on a phone), else halves. */
const listLayout = (count: number): LayoutProps => {
  const gapX = (base: 28 | 40) =>
    ({
      base,
      "rail-compact": 32,
      "max-phone": 20,
    }) as const;
  if (count === 1) return { columns: "fill", gapX: gapX(40) };
  if (count === 3) {
    return {
      columns: { base: "thirds", "max-phone": "halves" },
      gapX: gapX(28),
    };
  }
  return { columns: "halves", gapX: gapX(40) };
};

const STACK_NAME =
  "transition-move-color duration-ledger ease-out group-hover/stack:nudge-stack group-focus-within/stack:nudge-stack motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none";
const STACK_NAME_LAYOUT: LayoutProps = {
  display: "inline-block",
  alignSelf: { "max-phone": "center" },
  area: { "max-phone": "name" },
};
const STACK_NAME_LINK_LAYOUT: LayoutProps = {
  ...STACK_NAME_LAYOUT,
  my: "-12",
  minW: { base: 44, tiny: 0 },
  justifySelf: "start",
  py: 12,
  pr: 8,
  pl: 0,
};
const STACK_LINK_LAYOUT: LayoutProps = {
  display: "grid",
  minH: 44,
  columns: { base: "stack-link", "max-phone": "stack-link-phone" },
  align: "start",
  gap: 12,
  gapX: { "max-phone": 8 },
  gapY: { "max-phone": 2 },
  areas: { "max-phone": "stack-phone" },
};
const STACK_MARK_LAYOUT: LayoutProps = {
  display: "inline-flex",
  h: { base: 36, "max-phone": 30 },
  w: { base: 36, "max-phone": 30 },
  align: "center",
  justify: "center",
  area: { "max-phone": "mark" },
};
const STACK_MARK =
  "rounded-9 bg-mark-tile ring-1 ring-mark-ring max-phone:rounded-button max-phone:mark-scale-compact";
const MARK_IMG =
  "object-contain opacity-mark filter-mark transition-fade-move duration-ledger ease-out group-hover/stack:transform-scale-lift group-hover/stack:opacity-mark-lit group-focus-within/stack:transform-scale-lift group-focus-within/stack:opacity-mark-lit motion-reduce:group-hover/stack:transform-none motion-reduce:group-focus-within/stack:transform-none dark:opacity-mark-dark dark:filter-mark-dark dark:group-hover/stack:opacity-mark-dark-lit dark:group-focus-within/stack:opacity-mark-dark-lit";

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
      <Typography as="p" preset="secondaryFlow" mb={16} maxW="measure">
        <Typography preset="intro" as="span">
          {STACK_INTRO}
        </Typography>
      </Typography>
      {STACK.map((group) => (
        <Box key={group.category} mt={{ base: 28, "max-phone": 16 }}>
          <Typography
            as="h3"
            preset="stackGroupBlock"
            mb={2}
            pb={8}
            className="border-0 border-b border-dotted border-border-subtle"
          >
            <Typography preset="groupLabel" as="span">
              {group.category}
            </Typography>
          </Typography>
          <Grid
            as="ul"
            {...listLayout(group.tools.length)}
            className="list-none"
          >
            {group.tools.map((tool) => (
              <Box
                as="li"
                key={tool.name}
                py={{ base: 12, "max-phone": 8 }}
                col={
                  group.tools.length === 3
                    ? { "max-phone:last": "span-full" }
                    : undefined
                }
                className="stack-item group/stack"
              >
                {tool.logo ? (
                  /* Only the name is the link (underlined, with ↗);
                     the mark is not a silent second target. The name
                     link keeps a >=44px hit box via padding. */
                  <Typography
                    as="div"
                    preset="linkBlock"
                    {...STACK_LINK_LAYOUT}
                  >
                    <Box
                      as="span"
                      {...STACK_MARK_LAYOUT}
                      className={STACK_MARK}
                      aria-hidden="true"
                    >
                      <Box
                        as="img"
                        src={tool.logo}
                        alt=""
                        width={26}
                        height={26}
                        loading="lazy"
                        size="mark"
                        className={MARK_IMG}
                        style={markVars(tool.logo)}
                      />
                    </Box>
                    <Grid as="span" display={{ "max-phone": "contents" }}>
                      {tool.href ? (
                        <ExternalLink
                          preset="stackNameLinkBlock"
                          {...STACK_NAME_LINK_LAYOUT}
                          className={STACK_NAME}
                          href={tool.href}
                        >
                          <Typography preset="stackName" as="span">
                            {tool.name}
                          </Typography>
                          <ExtIcon />
                        </ExternalLink>
                      ) : (
                        <Typography
                          as="span"
                          preset="stackNameStaticBlock"
                          {...STACK_NAME_LAYOUT}
                          mb={2}
                          pt={2}
                          className={STACK_NAME}
                        >
                          <Typography preset="stackName" as="span">
                            {tool.name}
                          </Typography>
                        </Typography>
                      )}
                      <Typography
                        as="span"
                        preset="stackLineBlock"
                        area={{ "max-phone": "line" }}
                      >
                        <Typography preset="caption" as="span">
                          {tool.line}
                        </Typography>
                      </Typography>
                    </Grid>
                  </Typography>
                ) : (
                  <Typography
                    as="div"
                    preset="linkBlock"
                    {...STACK_LINK_LAYOUT}
                  >
                    <Typography
                      as="span"
                      preset="secondaryFlow"
                      {...STACK_MARK_LAYOUT}
                      className={cx(
                        STACK_MARK,
                        "opacity-mark-muted mark-glyph",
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
                    </Typography>
                    <Grid as="span" display={{ "max-phone": "contents" }}>
                      {/* Middot segment pairs stay whole; the
                          inter-pair middot is its own span so mobile
                          can drop it when pairs stack — no middot
                          dangling at a line end (review86). */}
                      <Typography
                        as="span"
                        preset="stackNameStaticBlock"
                        {...STACK_NAME_LAYOUT}
                        mb={2}
                        pt={2}
                        className={STACK_NAME}
                      >
                        {tool.name
                          .split(" · ")
                          .reduce<string[][]>((pairs, segment, i) => {
                            if (i % 2 === 0) pairs.push([segment]);
                            else pairs[pairs.length - 1].push(segment);
                            return pairs;
                          }, [])
                          .map((pair, i) => (
                            <Box
                              as="span"
                              key={pair.join("-")}
                              display={{ "max-phone": "block" }}
                            >
                              {i > 0 ? (
                                <Typography
                                  as="span"
                                  preset="flow"
                                  display={{ "max-phone": "none" }}
                                >
                                  {" · "}
                                </Typography>
                              ) : null}
                              <Typography preset="stackName" as="span">
                                {pair.join(" · ")}
                              </Typography>
                            </Box>
                          ))}
                      </Typography>
                      <Typography
                        as="span"
                        preset="stackLineBlock"
                        area={{ "max-phone": "line" }}
                      >
                        <Typography preset="caption" as="span">
                          {tool.line}
                        </Typography>
                      </Typography>
                    </Grid>
                  </Typography>
                )}
              </Box>
            ))}
          </Grid>
        </Box>
      ))}

      <Box
        as="details"
        mt={40}
        className="group/details border-0 border-t border-dotted border-border-subtle"
        open
      >
        <Typography
          as="summary"
          preset="flow"
          display="flex"
          minH={44}
          align="center"
          justify="between"
          gap={16}
          py={8}
          className="group/sum cursor-pointer list-none details-marker-hidden"
        >
          <Typography preset="inventoryTitleBlock" as="span">
            <Typography preset="inventoryTitle" as="span">
              The rest of the inventory
            </Typography>
          </Typography>
          <Typography
            as="span"
            preset="inventoryToggleBlock"
            display={{ base: "inline-flex", print: "none" }}
            align="center"
            gap={8}
            aria-hidden="true"
          >
            <Typography
              as="span"
              preset="flow"
              display={{ "group-open/details": "none" }}
            >
              Show all
            </Typography>
            <Typography
              as="span"
              preset="flow"
              display={{ base: "none", "group-open/details": "inline" }}
            >
              Hide
            </Typography>
            {/* One signal (review86 V06): the word alone, no chevron. */}
          </Typography>
        </Typography>
        <div className="stack-inventory">
          {STACK_INVENTORY.map((group) => (
            <Grid
              key={group.category}
              columns={{ base: "inventory", "max-phone": "fill" }}
              gap={{ base: 20, "max-phone": 8 }}
              py={{ base: 12, "max-phone": 16 }}
              className="border-0 border-t border-dotted border-border-subtle"
            >
              <Typography
                as="h4"
                preset="inventoryLabelBlock"
                mx={0}
                mt={4}
                mb={0}
              >
                <Typography preset="groupLabel" as="span">
                  {group.category}
                </Typography>
              </Typography>
              <Box as="ul" display="flex" wrap="wrap" align="center" gap={8}>
                {group.tools.map((tool, i) => (
                  <Typography
                    as="li"
                    preset="inventoryItemBlock"
                    key={tool.name}
                    display="inline-flex"
                    align="center"
                    gap={8}
                  >
                    {/* Middot separator (review91 V04): the plain
                        list reads as one ledger line, not floating
                        words. Decorative (aria-hidden — the list
                        already says it); CSS drops it where rows
                        wrap, so it never dangles at a line start. */}
                    {i > 0 ? (
                      <Typography
                        as="span"
                        preset="secondaryFlow"
                        display={{ "inventory-compact": "none" }}
                        aria-hidden="true"
                      >
                        ·
                      </Typography>
                    ) : null}
                    <span>
                      <Typography preset="inventoryTool" as="span">
                        {tool.name}
                      </Typography>
                    </span>
                  </Typography>
                ))}
              </Box>
            </Grid>
          ))}
        </div>
      </Box>
    </Section>
  );
}
