import Image from "next/image";
import { Chip } from "@/components/Chip";
import { Placeholder } from "@/components/Placeholder";
import type { Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
  variant?: "default" | "featured" | "compact";
  className?: string;
};

export function ProjectCard({
  project,
  variant = "default",
  className = "",
}: ProjectCardProps) {
  const isFeatured = variant === "featured";
  const isCompact = variant === "compact";
  const visibleStack = project.stack.slice(0, 3);

  const mediaWrapperClass = isCompact
    ? "relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-surface lg:aspect-auto lg:w-[40%]"
    : isFeatured
      ? "relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-surface lg:aspect-[16/10]"
      : "relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-surface";

  return (
    <article
      className={`card-lift group flex flex-col overflow-hidden rounded-2xl border border-card-line bg-paper shadow-sm ${
        isCompact ? "lg:flex-row" : ""
      } ${className}`.trim()}
    >
      <div className={mediaWrapperClass}>
        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.title}
            width={800}
            height={500}
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
          />
        ) : (
          <div aria-hidden="true" className="h-full w-full">
            <Placeholder label="" className="h-full w-full border-0 p-0" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-[family-name:var(--font-hero)] text-[22px] leading-snug font-normal text-hero-ink">
          {project.title}
        </h3>

        {project.summary ? (
          <p
            className={`mt-2 text-[15px] leading-relaxed text-card-muted ${
              isFeatured ? "line-clamp-2 lg:line-clamp-3" : "line-clamp-2"
            }`}
          >
            {project.summary}
          </p>
        ) : null}

        {visibleStack.length > 0 ? (
          <ul className="mt-auto flex flex-wrap gap-2 pt-4">
            {visibleStack.map((item) => (
              <li key={item}>
                <Chip>{item}</Chip>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
