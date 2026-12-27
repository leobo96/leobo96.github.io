import { Slab, Typography } from "@leobo96/design-system";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/** Who speaks, in the accent mono every session line starts with. */
function Who({ children }: { children: string }) {
  return (
    <Typography as="dt" preset="small" fontVariant="mono" tone="accent">
      {children}
    </Typography>
  );
}

/**
 * 96 Toolkit as the inverse block of the column: what it is in one line and one
 * feature built with it. Its links sit on its card under Projects.
 */
export function ToolkitStory() {
  const { toolkit } = useContent();
  const { session } = toolkit;
  return (
    <section id="toolkit" aria-labelledby="toolkit-heading">
      <div className="phone:py-32">
        <Slab>
          <div className="px-20 py-section-y phone:px-40 phone:py-64">
            <h2 id="toolkit-heading" className="type-statement">
              {toolkit.title}
              <span className="vivid-mark" aria-hidden="true">
                *
              </span>
            </h2>
            <div className="mt-20 max-w-measure">
              <Typography preset="body" tone="secondary">
                {toolkit.lede}
              </Typography>
            </div>
            <div className="mt-48">
              <figure className="draft-frame">
                <figcaption className="border-0 border-b border-solid border-border-subtle">
                  <div className="flex flex-wrap items-center justify-between gap-x-24 px-16 py-16 phone:px-24">
                    <Typography preset="small" fontVariant="mono" as="span">
                      {session.title}
                    </Typography>
                    <Typography
                      preset="small"
                      fontVariant="mono"
                      tone="secondary"
                      as="span"
                    >
                      {session.source}
                    </Typography>
                  </div>
                </figcaption>
                <dl className="m-0 grid grid-cols-session items-baseline gap-x-16 gap-y-28 px-16 py-32 phone:px-24">
                  <div className="contents">
                    <Who>{session.request.who}</Who>
                    <dd className="m-0">
                      <Typography as="p" preset="jobTitle" italic>
                        {session.request.text}
                      </Typography>
                    </dd>
                  </div>
                  {session.steps.map((line) => (
                    <div key={line.who} className="contents">
                      <Who>{line.who}</Who>
                      <dd className="m-0">
                        <Typography as="p" preset="small" fontVariant="mono">
                          {line.text}
                        </Typography>
                      </dd>
                    </div>
                  ))}
                  <div className="contents">
                    <Who>{session.report.who}</Who>
                    <dd className="m-0">
                      <Typography as="p" preset="lead">
                        {session.report.text}
                      </Typography>
                    </dd>
                  </div>
                </dl>
              </figure>
            </div>
          </div>
        </Slab>
      </div>
    </section>
  );
}
