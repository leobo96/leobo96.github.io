import { ExternalLink, Slab, Typography } from "@leobo96/design-system";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/**
 * The home's main story, as its own dark chapter: what 96 Toolkit is, the four
 * moves of a request, and one real request as the evidence.
 */
export function ToolkitStory() {
  const { TOOLKIT } = useContent();
  const { session } = TOOLKIT;
  return (
    <Slab as="section" id="toolkit" aria-labelledby="toolkit-heading">
      <div className="page-width">
        <div className="px-48 py-section-y max-phone:px-20">
          <h2 id="toolkit-heading" className="type-statement">
            {TOOLKIT.title}
            <span className="vivid-mark">*</span>
          </h2>
          <div className="mt-32 max-w-measure">
            <p className="type-aside">{TOOLKIT.lede}</p>
          </div>
          <div className="mt-64">
            <ol className="m-0 grid gap-x-32 p-0 md:grid-cols-2 xl:grid-cols-4">
              {TOOLKIT.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="list-none border-0 border-t border-solid border-border-subtle"
                >
                  <div className="flex flex-col gap-8 py-20">
                    <Typography
                      preset="small"
                      fontVariant="mono"
                      tone="accent"
                      as="span"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </Typography>
                    <Typography preset="jobTitle" as="h3">
                      {step.title}
                    </Typography>
                    <Typography preset="body" tone="secondary" as="p">
                      {step.body}
                    </Typography>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-56">
            <figure className="draft-frame bg-surface-page">
              <figcaption className="border-0 border-b border-solid border-border-subtle">
                <div className="flex flex-wrap items-center justify-between gap-x-24 px-24 max-phone:px-16">
                  <div className="py-12">
                    <Typography preset="small" fontVariant="mono" as="span">
                      {session.title}
                    </Typography>
                  </div>
                  <ExternalLink
                    href={session.source.href}
                    className="inline-flex min-h-size-44 items-center gap-4"
                  >
                    <Typography
                      preset="small"
                      fontVariant="mono"
                      tone="inherit"
                      as="span"
                    >
                      {session.source.label} <span aria-hidden="true">↗</span>
                    </Typography>
                  </ExternalLink>
                </div>
              </figcaption>
              <dl className="m-0 grid grid-cols-session items-baseline gap-x-16 gap-y-20 px-24 py-32 max-phone:px-16">
                {session.lines.map((line) => (
                  <div key={line.who} className="contents">
                    <dt className="contents">
                      <Typography
                        preset="small"
                        fontVariant="mono"
                        tone="secondary"
                        as="span"
                      >
                        {line.step}
                      </Typography>
                      <Typography
                        preset="small"
                        fontVariant="mono"
                        tone="accent"
                        as="span"
                      >
                        {line.who}
                      </Typography>
                    </dt>
                    <dd className="m-0">
                      {line.who === "you" ? (
                        <Typography preset="jobTitle" italic as="span">
                          {line.text}
                        </Typography>
                      ) : line.who === "report" ? (
                        <Typography preset="lead" as="span">
                          {line.text}
                        </Typography>
                      ) : (
                        <Typography preset="small" fontVariant="mono" as="span">
                          {line.text}
                        </Typography>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </figure>
          </div>
          <div className="mt-32">
            <p className="flex flex-wrap gap-x-24">
              {TOOLKIT.links.map((link) => (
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
            </p>
          </div>
        </div>
      </div>
    </Slab>
  );
}
