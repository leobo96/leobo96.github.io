import { Card, CardGrid } from "@leobo96/design-system";
import { Block } from "#/modules/_shared/ui/layout/Block";
import type { Project } from "#/modules/_shared/ui/layout/model";
import { useContent } from "#/modules/_shared/ui/layout/useContent";

function Logo({ src, colour }: { src: string; colour?: boolean }) {
  return (
    <span className={colour ? undefined : "filter-logo-mono"}>
      <img
        className="block h-size-24 w-size-24 object-contain"
        src={src}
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
            icon={<Logo src={project.logo} colour={project.colour} />}
            line={project.line}
            links={project.links}
          />
        ))}
      </CardGrid>
    </Block>
  );
}
