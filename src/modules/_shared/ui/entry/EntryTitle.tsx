import { Icon } from "@leobo96/design-system/src/components/Icon";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import type { Entry } from "#/modules/_shared/lib/content/model";

/* Product logo lockup in the entry head (Leonardo, 16 Dec 2026):
   every product mark is the same squircle tile before the serif
   title. Third-party marks render greyscale so brand colours never
   enter the palette; the 96* mark keeps its palette colours. */
export function EntryTitle({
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
      {linked ? <Icon id="external" /> : null}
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

function logoMark({ mono }: { mono: boolean }) {
  return mono ? "filter-logo-mono" : "";
}
