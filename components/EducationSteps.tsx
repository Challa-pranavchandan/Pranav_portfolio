import type { CSSProperties } from "react";
import { EducationReveal } from "@/components/EducationReveal";
import {
  BookIcon,
  GraduationCapIcon,
  SchoolIcon,
} from "@/components/icons";
import type { EducationEntry } from "@/content/profile";

type EducationStepsProps = {
  entries: EducationEntry[];
};

function renderEduIcon(icon?: string) {
  switch (icon) {
    case "school":
      return <SchoolIcon className="h-5 w-5" />;
    case "book":
      return <BookIcon className="h-5 w-5" />;
    case "graduation-cap":
      return <GraduationCapIcon className="h-5 w-5" />;
    default:
      return <GraduationCapIcon className="h-5 w-5" />;
  }
}

function getStepHeight(index: number, total: number): number {
  if (total === 3) {
    return [255, 350, 440][index];
  }
  if (total <= 1) {
    return 350;
  }
  return Math.round(255 + (index / (total - 1)) * (440 - 255));
}

function formatScoreSuffix(scoreMax?: number, scoreUnit?: string): string {
  const unit = scoreUnit?.trim() || "";
  if (unit === "CGPA") {
    return "CGPA";
  }
  if (scoreMax !== undefined && unit) {
    return `/${scoreMax} ${unit}`;
  }
  if (scoreMax !== undefined) {
    return `/${scoreMax}`;
  }
  return unit;
}

export function EducationSteps({ entries }: EducationStepsProps) {
  if (!entries || entries.length === 0) {
    return null;
  }

  const total = entries.length;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-[calc(var(--header-h)+16px)] bg-hero-bg py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="section-reveal">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-medium text-paper"
            >
              06
            </span>
            <span className="font-[family-name:var(--font-hero)] text-[13px] font-medium tracking-[0.2em] text-label-muted uppercase">
              EDUCATION
            </span>
          </div>

          <h2
            id="education-heading"
            className="mt-3 font-[family-name:var(--font-hero)] text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.1] font-light text-hero-ink"
          >
            Where I <em className="italic text-emphasis">studied.</em>
          </h2>
        </div>

        <EducationReveal>
          <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:items-end lg:gap-5">
            {entries.map((entry, index) => {
              const isLast = index === total - 1;
              const stepHeight = getStepHeight(index, total);
              const titleId = `edu-title-${index}`;
              const institution = entry.institution || entry.place;
              const dateRange =
                entry.start && entry.end
                  ? `${entry.start} – ${entry.end}`
                  : entry.year;
              const hasScore =
                entry.score !== undefined &&
                entry.scoreMax !== undefined &&
                entry.scoreMax > 0;
              const barPct = hasScore
                ? Math.max(
                    0,
                    Math.min(100, (entry.score! / entry.scoreMax!) * 100),
                  )
                : 0;
              const scoreSuffix = formatScoreSuffix(
                entry.scoreMax,
                entry.scoreUnit,
              );
              const spanBothOnTablet = total % 2 === 1 && isLast;

              return (
                <li
                  key={`${entry.title}-${index}`}
                  style={{ "--edu-delay": `${index * 120}ms` } as CSSProperties}
                  className={`edu-step-item flex flex-col ${
                    spanBothOnTablet ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-label-muted uppercase">
                    <span aria-hidden="true">▲</span>
                    <span>LEVEL {index + 1}</span>
                  </p>

                  <article
                    aria-labelledby={titleId}
                    style={{ "--step-h": `${stepHeight}px` } as CSSProperties}
                    className={`edu-step-card relative min-h-[220px] overflow-hidden rounded-3xl p-6 ${
                      isLast
                        ? "edu-step-card-dark bg-[linear-gradient(180deg,#3B3F46_0%,#2B2F36_100%)] text-paper shadow-[0_30px_60px_rgba(15,23,42,0.25)]"
                        : "edu-step-card-light border border-card-line bg-paper text-hero-ink shadow-[0_20px_40px_rgba(15,23,42,0.06)]"
                    }`}
                  >
                    {entry.end ? (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -right-2 bottom-[28%] font-[family-name:var(--font-hero)] text-[5rem] leading-none font-semibold select-none lg:text-[clamp(5rem,9vw,8rem)] ${
                          isLast
                            ? "text-white/[0.08]"
                            : "text-[rgba(51,51,51,0.06)]"
                        }`}
                      >
                        {entry.end}
                      </span>
                    ) : null}

                    <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                      <div className="flex items-start justify-between gap-4">
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                            isLast
                              ? "bg-white/12 text-paper"
                              : "bg-hero-bg text-hero-ink"
                          }`}
                        >
                          {renderEduIcon(entry.icon)}
                        </span>

                        {hasScore ? (
                          <div className="flex items-baseline gap-1.5 text-right">
                            <span className="sr-only">
                              Score: {entry.score} out of {entry.scoreMax}
                              {entry.scoreUnit ? ` ${entry.scoreUnit}` : ""}
                            </span>
                            <span
                              aria-hidden="true"
                              className="font-[family-name:var(--font-hero)] text-[2.5rem] leading-none font-semibold lg:text-[clamp(2.5rem,4.2vw,3.5rem)]"
                            >
                              {entry.score}
                            </span>
                            {scoreSuffix ? (
                              <span
                                aria-hidden="true"
                                className={`font-[family-name:var(--font-hero)] text-[12px] font-medium tracking-wide ${
                                  isLast ? "text-white/80" : "text-hero-ink/70"
                                }`}
                              >
                                {scoreSuffix}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                      </div>

                      <div className="mt-auto flex flex-col">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {entry.level ? (
                            <span
                              className={`rounded-md px-2.5 py-1 font-mono text-[11px] tracking-wider uppercase ${
                                isLast
                                  ? "bg-white/14 text-paper"
                                  : "bg-hero-pill text-hero-ink"
                              }`}
                            >
                              {entry.level}
                            </span>
                          ) : null}
                          {dateRange ? (
                            <span
                              className={`font-mono text-[12px] ${
                                isLast ? "text-white/80" : "text-hero-ink/70"
                              }`}
                            >
                              {dateRange}
                            </span>
                          ) : null}
                        </div>

                        <h3
                          id={titleId}
                          className="mt-3 font-[family-name:var(--font-hero)] text-[22px] leading-snug font-medium"
                        >
                          {entry.title}
                        </h3>

                        <p
                          className={`mt-1 line-clamp-2 text-[15px] leading-relaxed ${
                            isLast ? "text-white/80" : "text-hero-ink/70"
                          }`}
                        >
                          {institution}
                        </p>

                        {hasScore ? (
                          <div
                            aria-hidden="true"
                            className={`mt-4 h-1 w-full overflow-hidden rounded-full ${
                              isLast
                                ? "bg-white/20"
                                : "bg-[rgba(51,51,51,0.12)]"
                            }`}
                          >
                            <div
                              style={{ "--bar-w": `${barPct}%` } as CSSProperties}
                              className={`edu-bar-fill h-full rounded-full ${
                                isLast ? "bg-paper" : "bg-hero-ink"
                              }`}
                            />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>

          <div aria-hidden="true" className="mt-6 hidden lg:block">
            <div className="h-px w-full bg-timeline-line" />
            <div className="grid grid-flow-col auto-cols-fr gap-5">
              {entries.map((entry, idx) => (
                <div
                  key={`axis-${entry.title}-${idx}`}
                  className="flex flex-col items-start"
                >
                  <div className="h-2 w-px bg-timeline-line" />
                  <span className="mt-2 font-mono text-[12px] text-label-muted">
                    {entry.start || ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </EducationReveal>
      </div>
    </section>
  );
}
