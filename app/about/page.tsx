import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AboutTabs } from "@/components/AboutTabs";
import { BadgeCard } from "@/components/BadgeCard";
import { Chip } from "@/components/Chip";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { IntroVideo } from "@/components/IntroVideo";
import { Timeline } from "@/components/Timeline";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${profile.name}, education, experience, and technical skills.`,
};

function renderHeadline(headline?: string, emphasis?: string, fallback?: string) {
  if (!headline) {
    // TODO: add aboutHeadline and aboutHeadlineEmphasis in content/profile.ts
    return fallback ?? "";
  }

  if (!emphasis) {
    return headline;
  }

  const idx = headline.indexOf(emphasis);
  if (idx === -1) {
    return headline;
  }

  return (
    <>
      {headline.slice(0, idx)}
      <em className="italic text-emphasis">{emphasis}</em>
      {headline.slice(idx + emphasis.length)}
    </>
  );
}

function formatLinkLabel(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default function AboutPage() {
  const topSkills = profile.skills.flatMap((group) => group.items).slice(0, 7);

  const profileCards: {
    key: string;
    name: string;
    href: string;
    icon: ReactNode;
  }[] = [];

  if (profile.links.github && profile.links.github !== "#") {
    profileCards.push({
      key: "github",
      name: "GitHub",
      href: profile.links.github,
      icon: <GitHubIcon className="h-4 w-4" />,
    });
  }

  if (profile.links.linkedin && profile.links.linkedin !== "#") {
    profileCards.push({
      key: "linkedin",
      name: "LinkedIn",
      href: profile.links.linkedin,
      icon: <LinkedInIcon className="h-4 w-4" />,
    });
  }

  const timelineEntries = [
    ...[...profile.education].reverse().map((item, idx, arr) => ({
      title: item.title,
      place: item.place,
      year: item.year,
      current: profile.experience.length === 0 && idx === arr.length - 1,
    })),
    ...profile.experience.map((item, idx, arr) => ({
      title: item.title,
      place: item.place,
      year: "",
      current: idx === arr.length - 1,
    })),
  ];

  return (
    <div className="bg-hero-bg">
      <h1 className="sr-only">About</h1>

      <section
        aria-labelledby="about-heading"
        className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8 lg:py-28"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-medium text-paper">
            01
          </span>
          <span className="font-[family-name:var(--font-hero)] text-[13px] font-medium tracking-[0.2em] text-label-muted uppercase">
            ABOUT
          </span>
        </div>

        <div className="mt-10 flex flex-col gap-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <BadgeCard
              name={profile.name}
              roles={profile.roles}
              photo={profile.linkedinCard.photo}
            />
          </div>

          <div className="flex flex-col gap-8 lg:col-span-8">
            <h2
              id="about-heading"
              className="font-[family-name:var(--font-hero)] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.1] font-light text-hero-ink"
            >
              {renderHeadline(
                profile.aboutHeadline,
                profile.aboutHeadlineEmphasis,
                profile.name,
              )}
            </h2>

            <AboutTabs
              about={profile.about}
              experience={profile.experience}
              education={profile.education}
            />

            {topSkills.length > 0 ? (
              <ul aria-label="Key skills" className="flex flex-wrap gap-2">
                {topSkills.map((skill) => (
                  <li key={skill}>
                    <Chip>{skill}</Chip>
                  </li>
                ))}
              </ul>
            ) : null}

            {profileCards.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {profileCards.map((card) => (
                  <a
                    key={card.key}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${profile.name} on ${card.name}`}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-card-line bg-paper p-4 motion-safe:transition-all motion-safe:duration-150 motion-safe:hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-hero-ink text-paper">
                        {card.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="font-[family-name:var(--font-hero)] text-[14px] font-medium text-hero-ink">
                          {card.name}
                        </p>
                        <p className="truncate font-mono text-[12px] text-label-muted">
                          {formatLinkLabel(card.href)}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-label-muted transition-colors group-hover:text-hero-ink"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <Timeline entries={timelineEntries} />

        <div className="mt-16">
          <IntroVideo video={profile.introVideo} />
        </div>
      </section>
    </div>
  );
}
