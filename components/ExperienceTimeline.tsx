import { ExperienceCard } from "@/components/ExperienceCard";
import { TimelineProgress } from "@/components/TimelineProgress";
import { BookIcon, CodeIcon } from "@/components/icons";
import type { ExperienceEntry } from "@/content/profile";

type ExperienceTimelineProps = {
  entries: ExperienceEntry[];
};

function renderEntryIcon(icon?: string) {
  if (icon === "book") {
    return <BookIcon className="h-full w-full" />;
  }
  return <CodeIcon className="h-full w-full" />;
}

function renderBullet(text: string, index: number) {
  return (
    <li key={`${index}-${text.slice(0, 24)}`} className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-emphasis"
      />
      <span>{text}</span>
    </li>
  );
}

function sortByStartNewestFirst(entries: ExperienceEntry[]): ExperienceEntry[] {
  const indexed = entries.map((entry, idx) => ({ entry, idx }));
  indexed.sort((a, b) => {
    const aStart = a.entry.start?.trim() || "";
    const bStart = b.entry.start?.trim() || "";
    if (!aStart && !bStart) return a.idx - b.idx;
    if (!aStart) return 1;
    if (!bStart) return -1;
    const cmp = bStart.localeCompare(aStart);
    return cmp !== 0 ? cmp : a.idx - b.idx;
  });
  return indexed.map((item) => item.entry);
}

export function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  if (!entries || entries.length === 0) {
    return null;
  }

  const sorted = sortByStartNewestFirst(entries);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-[calc(var(--header-h)+16px)] bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="section-reveal">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-medium text-paper"
            >
              05
            </span>
            <span className="font-[family-name:var(--font-hero)] text-[13px] font-medium tracking-[0.2em] text-label-muted uppercase">
              EXPERIENCE
            </span>
          </div>

          <h2
            id="experience-heading"
            className="mt-3 font-[family-name:var(--font-hero)] text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] font-light text-hero-ink"
          >
            Where I&apos;ve <em className="italic text-emphasis">worked.</em>
          </h2>
        </div>

        <TimelineProgress>
          <ol className="flex flex-col gap-6">
            {sorted.map((entry, index) => {
              const role = entry.role || entry.title;
              const company = entry.company || entry.place;
              const bullets =
                entry.bullets && entry.bullets.length > 0
                  ? entry.bullets
                  : entry.note
                    ? [entry.note]
                    : [];

              const firstBullet =
                bullets.length > 0 ? renderBullet(bullets[0], 0) : null;
              const extraBullets =
                bullets.length > 1
                  ? bullets
                      .slice(1)
                      .map((bullet, idx) => renderBullet(bullet, idx + 1))
                  : null;

              return (
                <ExperienceCard
                  key={`${company}-${role}-${index}`}
                  index={index}
                  role={role}
                  company={company}
                  location={entry.location}
                  start={entry.start}
                  end={entry.end}
                  current={entry.current}
                  logo={entry.logo}
                  bulletsCount={bullets.length}
                  iconNode={renderEntryIcon(entry.icon)}
                  firstBullet={firstBullet}
                  extraBullets={extraBullets}
                />
              );
            })}
          </ol>
        </TimelineProgress>
      </div>
    </section>
  );
}
