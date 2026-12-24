import {
  ExternalLink,
  SignatureRule,
  Typography,
} from "@leobo96/design-system";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/**
 * The masthead: the home's first screen, on the drafting field. The page's one
 * signature (rule over "notes, late"), the name at display size, the exact job
 * title as its italic aside, one line, and the three places to find him.
 */
export function Frontispiece() {
  const { HOME, SIGNATURE, ABOUT } = useContent();
  return (
    <section id="home" aria-labelledby="home-heading" className="draft-field">
      <div className="page-width">
        <div className="px-48 py-section-y max-phone:px-20">
          <span className="flex flex-col items-start" aria-hidden="true">
            <SignatureRule intro />
            <span className="mt-4">
              <span className="type-signature-note">{SIGNATURE.note}</span>
            </span>
          </span>
          <div className="mt-32">
            <h1 id="home-heading" className="type-display">
              {HOME.name}
            </h1>
          </div>
          <div className="mt-16">
            <p className="m-0 flex flex-wrap gap-x-8">
              {HOME.titleSegments.map((segment, i) => (
                <span key={segment} className="max-phone:w-full">
                  <span className="nowrap-segment">
                    <Typography preset="jobTitle" as="span">
                      {segment}
                    </Typography>
                    {i < HOME.titleSegments.length - 1 ? (
                      <span
                        className="ml-8 max-phone:hidden"
                        aria-hidden="true"
                      >
                        <Typography preset="jobTitle" as="span">
                          ·
                        </Typography>
                      </span>
                    ) : null}
                  </span>
                </span>
              ))}
            </p>
          </div>
          <div className="mt-32 flex flex-wrap items-baseline justify-between gap-x-48 gap-y-16">
            <div className="max-w-measure-narrow">
              {HOME.lines.map((line) => (
                <p key={line} className="m-0">
                  <Typography preset="body" tone="secondary" as="span">
                    {line}
                  </Typography>
                </p>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-24">
              {ABOUT.links.map((link) => (
                <ExternalLink
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-size-44 items-center gap-4"
                >
                  <Typography
                    preset="small"
                    fontVariant="mono"
                    tone="inherit"
                    as="span"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </Typography>
                </ExternalLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
