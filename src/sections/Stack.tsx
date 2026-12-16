import { ExternalLink } from "../components/ExternalLink";
import { Section } from "../components/Section";
import { Typography } from "../components/Typography";
import { useContent } from "../hooks/useContent";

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
      <p className="entries-intro">
        <Typography
          preset="entryLine"
          weight="regular"
          colorScheme="secondary"
          as="span"
        >
          {STACK_INTRO}
        </Typography>
      </p>
      {STACK.map((group) => (
        <div key={group.category} className="stack-group">
          <h3 className="stack-category">
            <Typography
              size="entryTitle"
              weight="bold"
              colorScheme="primary"
              as="span"
            >
              {group.category}
            </Typography>
          </h3>
          <ul className={`stack-grid stack-grid-count-${group.tools.length}`}>
            {group.tools.map((tool) => (
              <li key={tool.name} className="stack-item">
                {tool.logo ? (
                  /* Only the name is the link (underlined, with ↗);
                     the mark is not a silent second target. The name
                     link keeps a >=44px hit box via padding. */
                  <div className="stack-link">
                    <span className="stack-mark" aria-hidden="true">
                      <img
                        src={tool.logo}
                        alt=""
                        width={26}
                        height={26}
                        loading="lazy"
                        data-mark={tool.logo
                          .split("/")
                          .pop()
                          ?.replace(/\.[^.]+$/, "")}
                      />
                    </span>
                    <span className="stack-body">
                      {tool.href ? (
                        <ExternalLink
                          className="stack-name"
                          href={tool.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Typography
                            size="entryTitle"
                            weight="bold"
                            colorScheme="primary"
                            as="span"
                          >
                            {tool.name}
                          </Typography>
                          <span className="ext-icon" aria-hidden="true">
                            ↗
                          </span>
                        </ExternalLink>
                      ) : (
                        <span className="stack-name stack-name-static">
                          <Typography
                            size="entryTitle"
                            weight="bold"
                            colorScheme="primary"
                            as="span"
                          >
                            {tool.name}
                          </Typography>
                        </span>
                      )}
                      <span className="stack-line">
                        <Typography
                          preset="entryLine"
                          weight="regular"
                          colorScheme="secondary"
                          as="span"
                        >
                          {tool.line}
                        </Typography>
                      </span>
                    </span>
                  </div>
                ) : (
                  <div className="stack-link stack-static">
                    <span className="stack-mark stack-glyph" aria-hidden="true">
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
                    <span className="stack-body">
                      {/* Middot segment pairs stay whole; the
                          inter-pair middot is its own span so mobile
                          can drop it when pairs stack — no middot
                          dangling at a line end (review86). */}
                      <span className="stack-name stack-name-static">
                        {tool.name
                          .split(" · ")
                          .reduce<string[][]>((pairs, segment, i) => {
                            if (i % 2 === 0) pairs.push([segment]);
                            else pairs[pairs.length - 1].push(segment);
                            return pairs;
                          }, [])
                          .map((pair, i) => (
                            <span key={pair.join("-")}>
                              {i > 0 ? (
                                <span className="stack-name-sep"> · </span>
                              ) : null}
                              <Typography
                                size="entryTitle"
                                weight="bold"
                                colorScheme="primary"
                                as="span"
                              >
                                {pair.join(" · ")}
                              </Typography>
                            </span>
                          ))}
                      </span>
                      <span className="stack-line">
                        <Typography
                          preset="entryLine"
                          weight="regular"
                          colorScheme="secondary"
                          as="span"
                        >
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

      <details className="stack-inventory-details" open>
        <summary className="stack-inventory-summary">
          <span className="stack-inventory-summary-label">
            <Typography
              size="entryTitle"
              weight="bold"
              colorScheme="primary"
              as="span"
            >
              The rest of the inventory
            </Typography>
          </span>
          <span className="stack-inventory-summary-hint" aria-hidden="true">
            <span className="stack-inventory-hint-closed">Show all</span>
            <span className="stack-inventory-hint-open">Hide</span>
            {/* One signal (review86 V06): the word alone, no chevron. */}
          </span>
        </summary>
        <div className="stack-inventory">
          {STACK_INVENTORY.map((group) => (
            <div key={group.category} className="stack-inventory-row">
              <h4 className="stack-inventory-category">
                <Typography size="label" colorScheme="secondary" as="span">
                  {group.category}
                </Typography>
              </h4>
              <ul className="stack-inventory-tools">
                {group.tools.map((tool, i) => (
                  <li key={tool.name} className="stack-inventory-tool">
                    {/* Middot separator (review91 V04): the plain
                        list reads as one ledger line, not floating
                        words. Decorative (aria-hidden — the list
                        already says it); CSS drops it where rows
                        wrap, so it never dangles at a line start. */}
                    {i > 0 ? (
                      <span className="stack-inventory-sep" aria-hidden="true">
                        ·
                      </span>
                    ) : null}
                    <span>
                      <Typography
                        preset="entryLine"
                        weight="regular"
                        colorScheme="secondary"
                        as="span"
                      >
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
