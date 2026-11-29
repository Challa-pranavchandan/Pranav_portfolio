import type { ReactNode } from "react";
import { AboutTabs } from "@/components/AboutTabs";
import { BadgeCard } from "@/components/BadgeCard";
import { Chip } from "@/components/Chip";
import { CodeIcon, GitHubIcon } from "@/components/icons";
import { Timeline, type TimelineEntry } from "@/components/Timeline";
import type { Profile } from "@/content/profile";

type AboutSectionProps = {
  profile: Profile;
};

function isValidProfileUrl(value?: string): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (!trimmed.toLowerCase().startsWith("http")) return false;
  if (trimmed.toLowerCase().includes("todo")) return false;
  return true;
}

function formatLinkLabel(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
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
    combined.length > 5
      ? [combined[0], ...combined.slice(-4)]
      : combined;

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
  const topSkills = profile.skills.flatMap((group) => group.items).slice(0, 7);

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
      handle: formatLinkLabel(ghUrl),
      icon: <GitHubIcon className="h-4 w-4" />,
    });
  } else {
    skippedReasons.push(
      !ghUrl
        ? "GitHub card skipped: links.github is empty"
        : `GitHub card skipped: links.github is "${ghUrl}" (must start with http and not contain TODO)`,
    );
  }

  const leetcodeRaw = profile.links.leetcode;
  const leetcodeUrl =
    (typeof leetcodeRaw === "string" ? leetcodeRaw : leetcodeRaw?.url)?.trim() ||
    "";
  const leetcodeHandle =
    typeof leetcodeRaw === "object" && leetcodeRaw !== null
      ? leetcodeRaw.handle
      : undefined;

  if (isValidProfileUrl(leetcodeUrl)) {
    profileCards.push({
      key: "leetcode",
      name: "LeetCode",
      href: leetcodeUrl,
      handle: leetcodeHandle?.trim() || formatLinkLabel(leetcodeUrl),
      icon: <CodeIcon className="h-4 w-4" />,
    });
  } else {
    skippedReasons.push(
      !leetcodeUrl
        ? "LeetCode card skipped: links.leetcode.url is empty"
        : `LeetCode card skipped: links.leetcode.url is "${leetcodeUrl}" (must start with http and not contain TODO)`,
    );
  }

  if (process.env.NODE_ENV !== "production" && skippedReasons.length > 0) {
    console.warn(`[AboutSection] ${skippedReasons.join(" | ")}`);
  }

  const timelineEntries = buildTimelineEntries(profile);

  const headline = (
    <h2
      id="about-section-heading"
      className="font-[family-name:var(--font-hero)] text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.1] font-light text-hero-ink"
    >
      {renderHeadline(
        firstName,
        profile.aboutHeadline,
        profile.aboutHeadlineEmphasis,
      )}
    </h2>
  );

  return (
    <section
      id="about"
      aria-labelledby="about-section-heading"
      className="scroll-mt-[calc(var(--header-h)+16px)] bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex items-center gap-3">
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

        <div className="mt-10 flex flex-col gap-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+24px)] lg:col-span-5">
            <BadgeCard
              name={profile.name}
              roles={profile.roles}
              photo={profile.linkedinCard.photo}
              location={profile.location}
            />
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <AboutTabs
              about={profile.about}
              experience={profile.experience}
              education={profile.education}
              headline={headline}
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
              <div className="flex flex-col gap-4 sm:flex-row">
                {profileCards.map((card) => (
                  <a
                    key={card.key}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${card.name} (opens in new tab)`}
                    className="group flex flex-1 items-center justify-between gap-3 rounded-xl border border-card-line bg-paper p-4 motion-safe:transition-all motion-safe:duration-150 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-chip-border-hover [@media(hover:hover)]:hover:shadow-sm"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-hero-ink text-paper"
                      >
                        {card.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="font-[family-name:var(--font-hero)] text-[14px] font-medium text-hero-ink">
                          {card.name}
                        </p>
                        <p className="truncate font-mono text-[12px] text-label-muted">
                          {card.handle}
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
      </div>
    </section>
  );
}
