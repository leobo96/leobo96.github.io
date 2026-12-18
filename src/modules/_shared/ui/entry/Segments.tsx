import { cx } from "tailwind-variants/lite";
import { ExternalLink } from "@leobo96/design-system/src/components/ExternalLink";
import { Icon } from "@leobo96/design-system/src/components/Icon";
import {
  Typography,
  typeRole,
} from "@leobo96/design-system/src/components/Typography";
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
          <ExternalLink
            key={`${segment.href}`}
            className={cx(
              "inline-block -mx-4 px-4",
              tall ? "-my-12 py-12" : "-my-8 py-8",
              typeRole("segmentLink"),
            )}
            href={segment.href}
          >
            <Typography preset="inlineLink" as="span">
              {segment.text}
            </Typography>
            <Icon id="external" />
          </ExternalLink>
        ) : (
          <Typography key={segment.text} preset="inlineLink" as="span">
            {segment.text}
          </Typography>
        ),
      )}
    </>
  );
}
