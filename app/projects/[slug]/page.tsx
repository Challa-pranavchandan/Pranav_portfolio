import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { MediaCarousel } from "@/components/MediaCarousel";
import { getProject, projects } from "@/content/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const hasOverview = Boolean(
    project.problem || project.role || project.outcome,
  );
  const isDev = process.env.NODE_ENV === "development";

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-12 md:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center self-start text-base font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
        >
          ← All projects
        </Link>
        <h1 className="text-[32px] leading-[1.1] font-bold md:text-[40px]">
          {project.title}
        </h1>
      </div>

      <section aria-label="Project media" className="mt-8">
        <MediaCarousel
          items={project.media}
          label={`${project.title} media`}
          emptyLabel="Screenshots / demo video"
        />
      </section>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section
          aria-labelledby="project-details-heading"
          className="rounded-[var(--radius-card)] border-2 border-ink bg-paper p-6"
        >
          <h2
            id="project-details-heading"
            className="text-[20px] leading-[1.2] font-semibold md:text-[22px]"
          >
            Details
          </h2>

          <dl className="mt-4 flex flex-col gap-4">
            <div>
              <dt className="text-sm text-muted">No. of pages</dt>
              <dd className="mt-1 text-base font-semibold text-ink">
                {project.pages}
              </dd>
            </div>

            {project.links.live || project.links.github ? (
              <div>
                <dt className="text-sm text-muted">Links</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.links.live ? (
                    <Button
                      href={project.links.live}
                      external
                      variant="outlined"
                    >
                      Live ↗
                    </Button>
                  ) : null}
                  {project.links.github ? (
                    <Button
                      href={project.links.github}
                      external
                      variant="outlined"
                    >
                      GitHub ↗
                    </Button>
                  ) : null}
                </dd>
              </div>
            ) : null}
          </dl>
        </section>

        <section
          aria-labelledby="project-overview-heading"
          className="rounded-[var(--radius-card)] border-2 border-ink bg-paper p-6"
        >
          <h2
            id="project-overview-heading"
            className="text-[20px] leading-[1.2] font-semibold md:text-[22px]"
          >
            Overview
          </h2>

          {hasOverview ? (
            <dl className="mt-4 flex flex-col gap-4">
              {project.problem ? (
                <div>
                  <dt className="text-sm font-semibold text-ink">Problem</dt>
                  <dd className="mt-1 text-base text-muted">
                    {project.problem}
                  </dd>
                </div>
              ) : null}
              {project.role ? (
                <div>
                  <dt className="text-sm font-semibold text-ink">Role</dt>
                  <dd className="mt-1 text-base text-muted">{project.role}</dd>
                </div>
              ) : null}
              {project.outcome ? (
                <div>
                  <dt className="text-sm font-semibold text-ink">Outcome</dt>
                  <dd className="mt-1 text-base text-muted">
                    {project.outcome}
                  </dd>
                </div>
              ) : null}
            </dl>
          ) : isDev ? (
            <p className="mt-4 text-sm text-muted">TODO: add overview</p>
          ) : null}

          {project.stack.length > 0 ? (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-ink">Tech stack</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Chip>{tech}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
