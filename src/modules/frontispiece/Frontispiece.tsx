import { ProfileLinks, Typography } from "@leobo96/design-system";
import { profileLinks } from "#/modules/_shared/ui/layout/profile-links";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/**
 * The masthead, on the drafting field: the signature note, the name, the exact
 * job title, one line and the three places to find him. The page's magenta mark
 * is the line under LB in the header or rail.
 */
export function Frontispiece() {
  const { home } = useContent();
  return (
    <section id="home" aria-labelledby="home-heading">
      {/* On a phone the field runs to both edges of the screen. */}
      <div className="-mx-20 phone:-mx-32 rail:mx-0">
        <div className="draft-field">
          <div className="px-20 pt-56 pb-64 phone:px-32 phone:pt-section-y rail:px-0">
            <p aria-hidden="true">
              <span className="type-signature-note">{home.note}</span>
            </p>
            <div className="mt-24">
              <h1 id="home-heading" className="type-masthead">
                {home.name}
              </h1>
            </div>
            <p className="mt-20 flex flex-wrap gap-x-8">
              {home.titleSegments.map((segment, i) => (
                <span key={segment} className="max-phone:w-full">
                  <span className="nowrap-segment">
                    <Typography preset="jobTitle" as="span">
                      {segment}
                    </Typography>
                    {i < home.titleSegments.length - 1 ? (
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
            <div className="mt-12">
              <Typography preset="body" tone="secondary">
                {home.line}
              </Typography>
            </div>
            <div className="mt-16">
              <ProfileLinks label={home.profiles} links={profileLinks} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
