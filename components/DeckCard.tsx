import Image from "next/image";
import Link from "next/link";
import { Chip } from "@/components/Chip";
import { ExternalLinkIcon, GitHubIcon } from "@/components/icons";
import { Placeholder } from "@/components/Placeholder";
import type { Project } from "@/content/projects";

type DeckCardProps = {
  project: Project;
  index: number;
  total: number;
};

export function DeckCard({ project, index, total }: DeckCardProps) {
  const titleId = `deck-project-title-${project.slug}`;
  const cardNumber = String(index + 1).padStart(2, "0");
  const totalNumber = String(total).padStart(2, "0");
  const metaLine = project.meta ?? project.role;
  const visibleStack = project.stack.slice(0, 5);
  const extraCount = project.stack.length - visibleStack.length;
  const hasLive = Boolean(project.links.live && project.links.live !== "#");
  const hasGithub = Boolean(project.links.github && project.links.github !== "#");

  return (
    <article
      aria-labelledby={titleId}
      className="deck-card group relative flex flex-col overflow-hidden rounded-3xl border border-card-line bg-paper shadow-[0_30px_60px_rgba(15,23,42,0.08)] md:min-h-[400px] md:flex-row"
    >
      <div className="relative z-10 flex flex-1 flex-col p-6 md:w-[55%] md:p-8 lg:p-10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 -left-2 z-0 select-none font-[family-name:var(--font-hero)] text-[120px] leading-none font-semibold text-hero-pill/60 md:-bottom-10 md:text-[200px]"
        >
          {cardNumber}
        </span>

        <div className="relative z-10 flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[12px] text-label-muted">
              {cardNumber} / {totalNumber}
            </span>
            <div aria-hidden="true" className="flex items-center gap-1.5">
              {Array.from({ length: total }).map((_, dotIndex) => (
                <span
                  key={dotIndex}
                  className={
                    dotIndex === index
                      ? "h-1.5 w-5 rounded-full bg-hero-ink"
                      : "h-1.5 w-1.5 rounded-full bg-timeline-line"
                  }
                />
              ))}
            </div>
          </div>

          {metaLine ? (
            <p className="mt-4 text-[13px] text-label-muted">{metaLine}</p>
          ) : null}

          <h3
            id={titleId}
            className={`${metaLine ? "mt-2" : "mt-4"} font-[family-name:var(--font-hero)] text-[26px] leading-[1.15] font-normal text-hero-ink md:text-[32px]`}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="deck-stretched-link after:absolute after:inset-0 focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </h3>

          {project.summary ? (
            <p className="mt-3 line-clamp-4 max-w-[52ch] text-[16px] leading-[1.7] text-card-muted">
              {project.summary}
            </p>
          ) : null}

          {visibleStack.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2">
              {visibleStack.map((item) => (
                <li key={item}>
                  <Chip className="rounded-md font-mono text-[12px]">{item}</Chip>
                </li>
              ))}
              {extraCount > 0 ? (
                <li>
                  <Chip className="rounded-md font-mono text-[12px]">
                    +{extraCount}
                  </Chip>
                </li>
              ) : null}
            </ul>
          ) : null}

          {hasLive || hasGithub ? (
            <div className="relative z-10 mt-auto flex flex-wrap items-center gap-6 pt-6">
              {hasLive ? (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-[family-name:var(--font-hero)] text-[14px] font-medium text-hero-ink transition-opacity hover:opacity-70"
                >
                  Live demo
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              ) : null}
              {hasGithub ? (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-[family-name:var(--font-hero)] text-[14px] font-medium text-hero-ink transition-opacity hover:opacity-70"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      <div className="relative order-first aspect-[16/10] w-full shrink-0 overflow-hidden rounded-t-3xl bg-surface md:order-last md:m-4 md:aspect-auto md:w-[45%] md:rounded-2xl md:border md:border-card-line">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-paper text-[16px] text-hero-ink shadow-sm"
        >
          ↗
        </span>

        {project.cover ? (
          <Image
            src={project.cover}
            alt={`${project.title} preview`}
            width={1000}
            height={640}
            className="deck-pan-image h-full w-[125%] max-w-none object-cover object-left"
          />
        ) : (
          <div aria-hidden="true" className="h-full w-full">
            <Placeholder label="" className="h-full w-full border-0 p-0" />
          </div>
        )}
      </div>
    </article>
  );
}
