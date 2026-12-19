import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "@leobo96/design-system/src/components/ExternalLink";
import { Icon } from "@leobo96/design-system/src/components/Icon";
import { Typography } from "@leobo96/design-system/src/components/Typography";
import type { Segment } from "#/modules/_shared/lib/content/model";

export function Segments({
  segments,
  tall,
}: {
  segments: Segment[];
  tall?: boolean;
}) {
  return (
    <>
      {segments.map((segment) =>
        segment.href ? (
          <div
            key={`${segment.href}`}
            className={cx(
              "inline-block -mx-4 px-4",
              tall ? "-my-12 py-12" : "-my-8 py-8",
            )}
          >
            <ExternalLink href={segment.href}>
              <Typography preset="inlineLink" as="span">
                {segment.text}
              </Typography>
              <Icon id="external" />
            </ExternalLink>
          </div>
        ) : (
          <Typography key={segment.text} preset="inlineLink" as="span">
            {segment.text}
          </Typography>
        ),
      )}
    </>
  );
}
