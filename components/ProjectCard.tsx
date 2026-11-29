import Image from "next/image";
import Link from "next/link";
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
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-card-line bg-paper shadow-sm motion-safe:transition-all motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-1 hover:shadow-md ${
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
            className="h-full w-full object-cover"
          />
        ) : (
          <div aria-hidden="true" className="h-full w-full">
            <Placeholder label="" className="h-full w-full border-0 p-0" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-[family-name:var(--font-hero)] text-[22px] leading-snug font-normal text-hero-ink">
            {project.title}
          </h3>
          <span
            aria-hidden="true"
            className="shrink-0 text-[18px] leading-snug text-hero-ink opacity-0 motion-safe:transition-opacity motion-safe:duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            →
          </span>
        </div>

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
    </Link>
  );
}
