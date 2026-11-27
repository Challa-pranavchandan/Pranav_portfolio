import Image from "next/image";
import { Button } from "@/components/Button";
import { Placeholder } from "@/components/Placeholder";
import type { Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const externalHref = project.links.live || project.links.github || "#";

  return (
    <article className="flex flex-col rounded-[var(--radius-card)] border-2 border-ink bg-paper p-4 md:p-5">
      {project.cover ? (
        <div className="relative aspect-[3/2] w-full overflow-hidden border-2 border-ink bg-surface">
          <Image
            src={project.cover}
            alt={project.title}
            width={600}
            height={400}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <Placeholder label="Screenshot" className="aspect-[3/2] w-full" />
      )}

      <h2 className="mt-4 text-[20px] leading-[1.2] font-semibold md:text-[22px]">
        {project.title}
      </h2>
      <p className="mt-2 flex-1 text-base text-muted">{project.summary}</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Button href={`/projects/${project.slug}`} variant="outlined">
          About
        </Button>
        <Button href={externalHref} external variant="outlined">
          Links ↗
        </Button>
      </div>
    </article>
  );
}

