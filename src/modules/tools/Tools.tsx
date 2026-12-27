import { Card, CardGrid, Typography } from "@leobo96/design-system";
import { markVars } from "#/modules/_shared/lib/stack-marks";
import { Block } from "#/modules/_shared/ui/layout/Block";
import type { StackTool } from "#/modules/_shared/ui/layout/model";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/* The mark, outside in: the box, the image grade (opacity, filter per brand,
   keyed by data-mark), the image. */
const MARK_BOX = "grid w-size-36 place-items-center";
const MARK_GRADE =
  "opacity-mark filter-mark dark:opacity-mark-dark dark:filter-mark-dark";
const GROUP_GRID =
  "grid grid-cols-fill gap-y-16 py-32 phone:grid-cols-stack-group phone:gap-x-20";
const INVENTORY_ROW = "border-0 border-t border-dotted border-border-subtle";
const INVENTORY_GRID =
  "grid grid-cols-inventory gap-20 py-12 max-phone:grid-cols-fill max-phone:gap-8 max-phone:py-16";

/** Architecture (two modules and the events between them) and OKR (a target)
 * have no brand mark. */
function DrawnGlyph({ name }: { name: NonNullable<StackTool["glyph"]> }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width="29"
      height="29"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "modules" ? (
        <>
          <rect x="2.5" y="3.5" width="8" height="7" />
          <rect x="13.5" y="13.5" width="8" height="7" />
          <path
            d="M10.5 7h4a3 3 0 0 1 3 3v3.5M13.5 17h-4a3 3 0 0 1-3-3v-3.5"
            strokeDasharray="0.1 3"
            strokeWidth="2.2"
          />
          <circle cx="14.5" cy="7" r="1.15" fill="currentColor" stroke="none" />
          <circle cx="9.5" cy="17" r="1.15" fill="currentColor" stroke="none" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function Mark({ tool }: { tool: StackTool }) {
  return (
    <span className={MARK_BOX}>
      {tool.logo ? (
        <span className={MARK_GRADE} style={markVars(tool.logo)}>
          <img
            className="block mark-size object-contain"
            src={tool.logo}
            alt=""
            width={26}
            height={26}
            loading="lazy"
          />
        </span>
      ) : tool.glyph ? (
        <span className="opacity-mark-muted">
          <DrawnGlyph name={tool.glyph} />
        </span>
      ) : null}
    </span>
  );
}

/** A flat card per tool; with a link the whole card opens it. */
function Tool({ tool }: { tool: StackTool }) {
  return (
    <Card
      variant="flat"
      iconPlacement="beside"
      titleStyle="mono"
      icon={<Mark tool={tool} />}
      title={tool.name}
      href={tool.href}
      external={Boolean(tool.href)}
      line={tool.line}
    />
  );
}

/**
 * Preferred stack by category, then the rest of the inventory in a native
 * <details>, open by default: keyboard accessible and complete without JS.
 */
export function Tools() {
  const { stack } = useContent();
  return (
    <Block id="stack" heading={stack.heading} intro={stack.intro}>
      {stack.groups.map((group) => (
        <div
          key={group.category}
          className="border-0 border-t border-dotted border-border-subtle"
        >
          <div className={GROUP_GRID}>
            <h3 className="pt-8">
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
            {/* A lone tool takes the whole row instead of half of it. */}
            {group.tools.length === 1 ? (
              <Tool tool={group.tools[0]} />
            ) : (
              <CardGrid columns={2} variant="flat">
                {group.tools.map((tool) => (
                  <Tool key={tool.name} tool={tool} />
                ))}
              </CardGrid>
            )}
          </div>
        </div>
      ))}

      <div className="mt-8">
        <details
          className="group/details border-0 border-t border-dotted border-border-subtle"
          open
        >
          {/* The summary's label is the Typography text inside it. */}
          {/* oxlint-disable-next-line jsx-a11y/control-has-associated-label */}
          <summary className="cursor-pointer list-none details-marker-hidden">
            <span className="flex min-h-size-44 items-center justify-between gap-16 py-8">
              <Typography preset="jobTitle" as="span">
                {stack.inventoryTitle}
              </Typography>
              <span className="inline-flex print:hidden" aria-hidden="true">
                <span className="group-open/details:hidden">
                  <Typography
                    preset="small"
                    fontVariant="mono"
                    uppercase
                    spaced
                    tone="secondary"
                    as="span"
                  >
                    {stack.showAll} ▸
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
                    {stack.hide} ▾
                  </Typography>
                </span>
              </span>
            </span>
          </summary>
          <div className="stack-inventory">
            {stack.inventory.map((group) => (
              <div key={group.category} className={INVENTORY_ROW}>
                <div className={INVENTORY_GRID}>
                  <h4 className="m-0">
                    <Typography preset="label" fontVariant="mono" as="span">
                      {group.category}
                    </Typography>
                  </h4>
                  <ul className="flex flex-wrap items-center gap-x-20 gap-y-8">
                    {group.tools.map((tool) => (
                      <li key={tool.name}>
                        <Typography
                          preset="small"
                          fontVariant="mono"
                          tone="secondary"
                          as="span"
                        >
                          {tool.name}
                        </Typography>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </details>
      </div>
    </Block>
  );
}
