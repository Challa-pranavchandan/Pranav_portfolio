import type { CSSProperties, ReactNode } from "react";
import { AboutTabs } from "@/components/AboutTabs";
import { AboutTagsReveal } from "@/components/AboutTagsReveal";
import { BadgeCard } from "@/components/BadgeCard";
import { Chip } from "@/components/Chip";
import { CodeSlashIcon, GitHubIcon } from "@/components/icons";
import { ProfileLinkCard } from "@/components/ProfileLinkCard";
import { Timeline, type TimelineEntry } from "@/components/Timeline";
import type { Profile } from "@/content/profile";

type AboutSectionProps = {
  profile: Profile;
};

function isValidProfileUrl(value?: string): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || !trimmed.startsWith("https://")) return false;
  if (trimmed.toLowerCase().includes("todo")) return false;
  try {
    const parsed = new URL(trimmed);
    return Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

function deriveHandle(url: string, handle?: string): string {
  const trimmedHandle = handle?.trim();
  if (trimmedHandle) return trimmedHandle;

  try {
    const segments = new URL(url).pathname.split("/").filter(Boolean);
    const last = segments[segments.length - 1];
    if (last) {
      return last.startsWith("@") ? last : `@${last}`;
    }
  } catch {
    // Fallback to raw URL if parsing fails
  }
  return url;
}

function renderHeadline(
  firstName: string,
  headline?: string,
  emphasis?: string,
): ReactNode {
  if (!headline) {
    // TODO: add aboutHeadline and aboutHeadlineEmphasis in content/profile.ts
    return (
      <>
        Meet <em className="italic text-emphasis">{firstName}.</em>
      </>
    );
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

function buildTimelineEntries(profile: Profile): TimelineEntry[] {
  type RawEntry = {
    title: string;
    place: string;
    year: string;
    start: string;
    current: boolean;
    order: number;
  };

  const eduItems: RawEntry[] = profile.education.map((item, idx) => {
    const start = item.start?.trim() || "";
    const end = item.end?.trim() || "";
    const year = start && end ? `${start} – ${end}` : start || item.year || "";
    return {
      title: item.title,
      place: item.institution || item.place,
      year: start ? year : "",
      start,
      current: false,
      order: idx,
    };
  });

  const expItems: RawEntry[] = profile.experience.map((item, idx) => {
    const start = item.start?.trim() || "";
    const end = item.end?.trim() || "";
    const isCurrent = Boolean(item.current || (start && !end));
    const year = start
      ? `${start} – ${end || (isCurrent ? "Present" : "")}`.replace(
          /\s–\s$/,
          "",
        )
      : "";
    return {
      title: item.role || item.title,
      place: item.company || item.place,
      year,
      start,
      current: isCurrent,
      order: eduItems.length + idx,
    };
  });

  const combined = [...eduItems, ...expItems];

  // Chronological oldest to newest by start; empty dates stay after dated ones
  combined.sort((a, b) => {
    if (!a.start && !b.start) return a.order - b.order;
    if (!a.start) return 1;
    if (!b.start) return -1;
    const cmp = a.start.localeCompare(b.start);
    return cmp !== 0 ? cmp : a.order - b.order;
  });

  // Never more than 5 columns: earliest + 4 most recent
  const capped =
    combined.length > 5 ? [combined[0], ...combined.slice(-4)] : combined;

  const hasExplicitCurrent = capped.some((item) => item.current);

  return capped.map((item, idx) => ({
    title: item.title,
    place: item.place,
    year: item.year,
    current: hasExplicitCurrent ? item.current : idx === capped.length - 1,
  }));
}

export function AboutSection({ profile }: AboutSectionProps) {
  const firstName = profile.name.trim().split(/\s+/)[0] || profile.name.trim();
  const topSkills = Array.from(
    new Set([
      ...profile.skills.flatMap((group) => group.items).slice(0, 7),
      "MERN",
      "FastAPI",
      "Maintenance",
    ]),
  );

  const profileCards: {
    key: string;
    name: string;
    href: string;
    handle: string;
    icon: ReactNode;
  }[] = [];

  const skippedReasons: string[] = [];

  const ghUrl = profile.links.github?.trim() || "";
  if (isValidProfileUrl(ghUrl)) {
    profileCards.push({
      key: "github",
      name: "GitHub",
      href: ghUrl,
      handle: deriveHandle(ghUrl),
      icon: <GitHubIcon className="h-[22px] w-[22px]" />,
    });
  } else {
    skippedReasons.push(
      !ghUrl
        ? "GitHub card skipped: links.github is empty"
        : `GitHub card skipped: links.github is "${ghUrl}" (must start with "https://")`,
    );
  }

  const leetcodeRaw = profile.links.leetcode;
  const leetcodeUrl =
    (typeof leetcodeRaw === "string"
      ? leetcodeRaw
      : leetcodeRaw?.url
    )?.trim() || "";
  const leetcodeHandle =
    typeof leetcodeRaw === "object" && leetcodeRaw !== null
      ? leetcodeRaw.handle
      : undefined;

  if (isValidProfileUrl(leetcodeUrl)) {
    profileCards.push({
      key: "leetcode",
      name: "LeetCode",
      href: leetcodeUrl,
      handle: deriveHandle(leetcodeUrl, leetcodeHandle),
      icon: <CodeSlashIcon className="h-[22px] w-[22px]" />,
    });
  } else {
    skippedReasons.push(
      !leetcodeUrl
        ? "LeetCode card skipped: links.leetcode.url is empty"
        : `LeetCode card skipped: links.leetcode.url is "${leetcodeUrl}" (must start with "https://")`,
    );
  }

  if (process.env.NODE_ENV !== "production" && skippedReasons.length > 0) {
    console.warn(`[AboutSection] ${skippedReasons.join(" | ")}`);
  }

  const timelineEntries = buildTimelineEntries(profile);

  const makeHeadlineNode = (text?: string, emphasis?: string) => (
    <h2
      id="about-section-heading"
      className="mt-2 max-w-3xl text-balance font-[family-name:var(--font-hero)] text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-hero-ink"
    >
      {renderHeadline(firstName, text, emphasis)}
    </h2>
  );

  const headline = makeHeadlineNode(
    profile.aboutHeadline,
    profile.aboutHeadlineEmphasis,
  );

  const experienceHeadlines: Record<number, ReactNode> = {};
  profile.experience.forEach((entry, idx) => {
    if (entry.aboutHeadline) {
      experienceHeadlines[idx] = makeHeadlineNode(
        entry.aboutHeadline,
        entry.aboutHeadlineEmphasis,
      );
    }
  });

  const backgroundHeadline = profile.backgroundHeadline
    ? makeHeadlineNode(
        profile.backgroundHeadline,
        profile.backgroundHeadlineEmphasis,
      )
    : undefined;

  return (
    <section
      id="about"
      aria-labelledby="about-section-heading"
      className="scroll-mt-[calc(var(--header-h)+16px)] bg-paper py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="section-reveal flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-medium text-paper"
          >
            01
          </span>
          <span className="font-[family-name:var(--font-hero)] text-[13px] font-medium tracking-[0.2em] text-label-muted uppercase">
            ABOUT
          </span>
        </div>

        <div className="section-reveal mt-8 flex flex-col gap-6 md:gap-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:col-span-5">
            <BadgeCard
              name={profile.name}
              roles={profile.roles}
              photo={profile.linkedinCard.photo}
              location={profile.location}
            />
          </div>

          <div className="relative isolate lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 rounded-3xl opacity-[0.07] [background-image:radial-gradient(circle_at_center,var(--color-emphasis),transparent_70%)]"
            />
            <AboutTabs
              about={profile.about}
              experience={profile.experience}
              education={profile.education}
              headline={headline}
              experienceHeadlines={experienceHeadlines}
              backgroundHeadline={backgroundHeadline}
              backgroundSummary={profile.backgroundSummary}
              footer={
                <>
                  {topSkills.length > 0 ? (
                    <AboutTagsReveal>
                      <ul
                        aria-label="Key skills"
                        className="flex flex-wrap gap-3 pt-2"
                      >
                        {topSkills.map((skill, index) => (
                          <li
                            key={skill}
                            style={
                              {
                                "--tag-delay": `${Math.min(index * 50, 450)}ms`,
                                "--tag-wave-delay": `${900 + index * 90}ms`,
                              } as CSSProperties
                            }
                            className="about-tag-item"
                          >
                            <span className="about-tag-wave inline-block">
                              <Chip size="md" className="about-tag-chip">
                                {skill}
                              </Chip>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </AboutTagsReveal>
                  ) : null}

                  {profileCards.length > 0 ? (
                    <div className="flex flex-wrap gap-4">
                      {profileCards.map((card) => (
                        <ProfileLinkCard
                          key={card.key}
                          platform={card.name}
                          href={card.href}
                          handle={card.handle}
                          icon={card.icon}
                        />
                      ))}
                    </div>
                  ) : null}
                </>
              }
            />
          </div>
        </div>

        <Timeline entries={timelineEntries} />
      </div>
    </section>
  );
}
