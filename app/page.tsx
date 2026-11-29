import type { Metadata } from "next";
import { ContactCta } from "@/components/ContactCta";
import { Hero } from "@/components/Hero";
import { ProjectDeck } from "@/components/ProjectDeck";
import { TechStack } from "@/components/TechStack";
import { Timeline } from "@/components/Timeline";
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero name={profile.name} roles={profile.roles} />

      <ProjectDeck projects={featuredProjects} />

      <TechStack
        skills={profile.skills}
        featuredStack={profile.featuredStack}
      />

      {profile.openFor && profile.openFor.length > 0 ? (
        <section
          id="open-for"
          aria-labelledby="open-for-heading"
          className="scroll-mt-[calc(var(--header-h)+16px)] bg-hero-bg py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <h2
              id="open-for-heading"
              className="font-[family-name:var(--font-hero)] text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.1] font-light text-hero-ink"
            >
              Open <em className="italic text-emphasis">for.</em>
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profile.openFor.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl border border-card-line bg-paper p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                >
                  <p className="font-[family-name:var(--font-hero)] text-[16px] font-medium text-hero-ink">
                    {item.label}
                  </p>
                  {item.note ? (
                    <p className="mt-1.5 text-[14px] leading-relaxed text-card-muted">
                      {item.note}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {profile.experience.length > 0 ? (
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="scroll-mt-[calc(var(--header-h)+16px)] bg-hero-bg py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <h2
              id="experience-heading"
              className="font-[family-name:var(--font-hero)] text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.1] font-light text-hero-ink"
            >
              Experience
            </h2>
            <Timeline
              entries={profile.experience.map((item, idx, arr) => ({
                title: item.title,
                place: `${item.place} — ${item.note}`,
                year: "",
                current: idx === arr.length - 1,
              }))}
            />
          </div>
        </section>
      ) : null}

      {profile.education.length > 0 ? (
        <section
          id="education"
          aria-labelledby="education-heading"
          className="scroll-mt-[calc(var(--header-h)+16px)] bg-paper py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <h2
              id="education-heading"
              className="font-[family-name:var(--font-hero)] text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.1] font-light text-hero-ink"
            >
              Education
            </h2>
            <Timeline
              entries={[...profile.education]
                .reverse()
                .map((item, idx, arr) => ({
                  title: item.title,
                  place: item.place,
                  year: item.year,
                  current: idx === arr.length - 1,
                }))}
            />
          </div>
        </section>
      ) : null}

      <ContactCta
        links={profile.links}
        headline={profile.contactHeadline}
        headlineEmphasis={profile.contactHeadlineEmphasis}
        blurb={profile.contactBlurb}
      />
    </>
  );
}
