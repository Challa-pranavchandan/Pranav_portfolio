import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { LinkedInCard } from "@/components/LinkedInCard";
import { Placeholder } from "@/components/Placeholder";
import { RoleRotator } from "@/components/RoleRotator";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  description: profile.intro,
};

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const sameAs = [
    profile.links.linkedin,
    profile.links.github,
    profile.links.twitter,
  ].filter((url): url is string => Boolean(url && url !== "#"));

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    jobTitle: profile.roles[0],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <section className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="flex-1">
          <h1 className="text-[44px] leading-[1.1] font-bold md:text-[64px]">
            <span className="block">Hey,</span>
            <span className="block">I&apos;m {profile.name}</span>
          </h1>

          <p className="mt-6 text-[24px] leading-[1.3] font-semibold md:text-[32px]">
            I&apos;m a <RoleRotator roles={profile.roles} />
          </p>

          <p className="mt-6 max-w-[65ch] text-base text-muted">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/projects" variant="filled">
              Works
            </Button>
            <Button href="/resume.pdf" external variant="outlined">
              Resume
            </Button>
          </div>
        </div>

        <div className="w-full shrink-0 md:w-[320px]">
          <LinkedInCard
            name={profile.name}
            headline={profile.linkedinCard.headline}
            photo={profile.linkedinCard.photo}
            href={profile.links.linkedin}
          />
          <div className="mt-4">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center text-base font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
            >
              Wanna know me? →
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-projects-heading" className="mt-16">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="featured-projects-heading"
            className="text-[28px] leading-[1.1] font-bold md:text-[32px]"
          >
            Featured projects
          </h2>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center text-base font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
          >
            All projects →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col rounded-[var(--radius-card)] border-2 border-ink bg-paper p-4 transition-colors hover:border-accent"
            >
              {project.cover ? (
                <div className="relative aspect-[3/2] w-full overflow-hidden border-2 border-ink bg-surface">
                  <Image
                    src={project.cover}
                    alt={project.title}
                    width={450}
                    height={300}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <Placeholder
                  label="Screenshot"
                  className="aspect-[3/2] w-full"
                />
              )}
              <h3 className="mt-4 text-[20px] leading-[1.2] font-semibold text-ink group-hover:text-accent">
                {project.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="tech-stack-heading" className="mt-16">
        <h2
          id="tech-stack-heading"
          className="text-[28px] leading-[1.1] font-bold md:text-[32px]"
        >
          Tech stack
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {profile.featuredStack.map((item) => (
            <li key={item}>
              <Chip>{item}</Chip>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
