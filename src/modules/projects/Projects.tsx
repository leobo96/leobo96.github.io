import type { CSSProperties } from "react";
import { cx } from "tailwind-variants/lite";
import { Card, CardGrid } from "@leobo96/design-system";
import { Block } from "#/modules/_shared/ui/layout/Block";
import type { Project } from "#/modules/_shared/ui/layout/model";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

/* On the dark page every tile goes grey and is lifted, or it disappears. */
function Logo({ project }: { project: Project }) {
  return (
    <span
      className={cx(
        !project.colour && "filter-logo-mono",
        "dark:opacity-mark-muted dark:filter-mark-dark",
      )}
      style={
        {
          "--mark-invert": 0,
          "--mark-bright-dark": project.darkBrightness,
        } as CSSProperties
      }
    >
      <img
        className="block h-size-24 w-size-24 object-contain"
        src={project.logo}
        alt=""
        width={24}
        height={24}
      />
    </span>
  );
}

/** Three cards, one per project; each opens its product. */
export function Projects() {
  const { projects } = useContent();
  return (
    <Block id="projects" heading={projects.heading}>
      <CardGrid phone={1}>
        {projects.entries.map((project: Project) => (
          <Card
            key={project.title}
            titleAs="h3"
            titleStyle="large"
            title={project.title}
            href={project.href}
            external
            icon={<Logo project={project} />}
            line={project.line}
            links={project.links}
          />
        ))}
      </CardGrid>
    </Block>
  );
}
