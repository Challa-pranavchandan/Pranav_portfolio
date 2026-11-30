import Link from "next/link";
import type { CSSProperties } from "react";
import { DeckCard } from "@/components/DeckCard";
import { DeckScroll } from "@/components/DeckScroll";
import type { Project } from "@/content/projects";

type ProjectDeckProps = {
  projects: Project[];
};

export function ProjectDeck({ projects }: ProjectDeckProps) {
  const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

  return (
    <section
      id="work"
      aria-labelledby="featured-projects-heading"
      className="scroll-mt-[calc(var(--header-h)+16px)] bg-hero-bg py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="section-reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-medium text-paper"
              >
                02
              </span>
              <span className="font-[family-name:var(--font-hero)] text-[13px] font-medium tracking-[0.2em] text-label-muted uppercase">
                SELECTED WORK
              </span>
            </div>
            <h2
              id="featured-projects-heading"
              className="mt-2 font-[family-name:var(--font-hero)] text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] font-light text-hero-ink"
            >
              Things I&apos;ve{" "}
              <em className="italic text-emphasis">built.</em>
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-block w-fit border-b-2 border-hero-ink pb-0.5 font-[family-name:var(--font-hero)] text-[18px] leading-tight font-light text-hero-ink transition-opacity hover:opacity-70"
          >
            All projects →
          </Link>
        </div>

        <DeckScroll>
          <ol className="mt-12 flex flex-col">
            {sortedProjects.map((project, index) => (
              <li
                key={project.slug}
                data-deck-item
                style={
                  {
                    "--i": index,
                    zIndex: index + 1,
                  } as CSSProperties
                }
                className={`deck-item ${
                  index < sortedProjects.length - 1 ? "mb-[12vh]" : ""
                }`.trim()}
              >
                <DeckCard
                  project={project}
                  index={index}
                  total={sortedProjects.length}
                />
              </li>
            ))}
          </ol>
        </DeckScroll>
      </div>
    </section>
  );
}
