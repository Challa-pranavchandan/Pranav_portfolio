import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected full-stack and AI projects built by Pranav.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-12 md:py-16">
      <h1 className="text-[34px] leading-[1.1] font-bold md:text-[48px]">
        Projects
      </h1>

      {/* Filter chips (e.g. All, Full-stack, AI) would go here if there are more than 6 projects. */}

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
