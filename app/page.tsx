import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { ContactCta } from "@/components/ContactCta";
import { EducationSteps } from "@/components/EducationSteps";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Hero } from "@/components/Hero";
import { OpenFor } from "@/components/OpenFor";
import { ProjectDeck } from "@/components/ProjectDeck";
import { TechStack } from "@/components/TechStack";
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
      <Hero
        name={profile.name}
        roles={profile.roles}
        location={profile.location}
        availability={profile.availability}
        availableForWork={profile.availableForWork}
        hasOpenFor={Boolean(profile.openFor && profile.openFor.length > 0)}
      />

      <AboutSection profile={profile} />

      <ProjectDeck projects={featuredProjects} />

      <TechStack
        skills={profile.skills}
        featuredStack={profile.featuredStack}
      />

      <OpenFor
        services={profile.openFor}
        headline={profile.openForHeadline}
        intro={profile.openForIntro}
      />

      <ExperienceTimeline entries={profile.experience} />

      <EducationSteps entries={profile.education} />

      <ContactCta
        links={profile.links}
        headline={profile.contactHeadline}
        headlineEmphasis={profile.contactHeadlineEmphasis}
        blurb={profile.contactBlurb}
      />
    </>
  );
}
