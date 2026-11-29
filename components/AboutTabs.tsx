"use client";

import { type ReactNode, useRef, useState } from "react";
import {
  BookIcon,
  CodeIcon,
  GraduationCapIcon,
  SparkleIcon,
} from "@/components/icons";
import type { EducationEntry, ExperienceEntry } from "@/content/profile";

type AboutTabsProps = {
  about?: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  headline?: ReactNode;
};

type TabDef = {
  key: string;
  label: string;
  icon: ReactNode;
  kind: "short" | "experience" | "background";
  expIndex?: number;
};

function getShortCompanyName(company: string): string {
  return company
    .replace(/\s*\(.*?\)\s*/g, " ")
    .replace(/\s+(Pvt\.?\s*Ltd\.?|Inc\.?|LLC|Ltd\.?).*$/i, "")
    .trim();
}

function renderTabIcon(icon?: string) {
  if (icon === "book") {
    return <BookIcon className="h-3.5 w-3.5 shrink-0" />;
  }
  return <CodeIcon className="h-3.5 w-3.5 shrink-0" />;
}

function formatScoreText(entry: EducationEntry): string {
  if (entry.score === undefined || entry.scoreMax === undefined) {
    return "";
  }
  const unit = entry.scoreUnit?.trim() || "";
  if (unit === "CGPA") {
    return `${entry.score} CGPA`;
  }
  if (unit) {
    return `${entry.score}/${entry.scoreMax} ${unit}`;
  }
  return `${entry.score}/${entry.scoreMax}`;
}

export function AboutTabs({
  about,
  experience,
  education,
  headline,
}: AboutTabsProps) {
  const tabs: TabDef[] = [];

  if (about && about.trim().length > 0) {
    tabs.push({
      key: "short",
      label: "Short version",
      icon: <SparkleIcon className="h-3.5 w-3.5 shrink-0" />,
      kind: "short",
    });
  }

  experience.forEach((entry, idx) => {
    const company = entry.company || entry.place;
    const bullets =
      entry.bullets && entry.bullets.length > 0
        ? entry.bullets
        : entry.note
          ? [entry.note]
          : [];
    if (company && bullets.length > 0) {
      tabs.push({
        key: `exp-${idx}`,
        label: `At ${getShortCompanyName(company)}`,
        icon: renderTabIcon(entry.icon),
        kind: "experience",
        expIndex: idx,
      });
    }
  });

  if (education.length > 0) {
    tabs.push({
      key: "background",
      label: "Background",
      icon: <GraduationCapIcon className="h-3.5 w-3.5 shrink-0" />,
      kind: "background",
    });
  }

  const [activeKey, setActiveKey] = useState<string>(tabs[0]?.key ?? "short");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (tabs.length === 0) {
    return headline ? <div>{headline}</div> : null;
  }

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveKey(tabs[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="About sections"
        className="flex flex-wrap gap-2"
      >
        {tabs.map((tab, index) => {
          const isSelected = activeKey === tab.key;
          return (
            <button
              key={tab.key}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`about-tab-${tab.key}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`about-panel-${tab.key}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveKey(tab.key)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-[family-name:var(--font-hero)] text-[13px] font-medium transition-colors duration-150 ${
                isSelected
                  ? "border-hero-ink bg-hero-ink text-paper"
                  : "border-card-line bg-paper text-nav-ink hover:border-hero-ink"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {headline ? <div className="mt-8">{headline}</div> : null}

      <div className="mt-6 grid grid-cols-1 grid-rows-1">
        {tabs.map((tab) => {
          const isSelected = activeKey === tab.key;
          const expEntry =
            tab.kind === "experience" && tab.expIndex !== undefined
              ? experience[tab.expIndex]
              : undefined;

          const expBullets = expEntry
            ? expEntry.bullets && expEntry.bullets.length > 0
              ? expEntry.bullets
              : expEntry.note
                ? [expEntry.note]
                : []
            : [];

          const expDateRange =
            expEntry && (expEntry.start || expEntry.end)
              ? [expEntry.start, expEntry.end || (expEntry.current ? "Present" : "")]
                  .filter(Boolean)
                  .join(" – ")
              : "";

          return (
            <div
              key={tab.key}
              id={`about-panel-${tab.key}`}
              role="tabpanel"
              aria-labelledby={`about-tab-${tab.key}`}
              aria-hidden={!isSelected}
              inert={!isSelected || undefined}
              className={`col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-150 ${
                isSelected
                  ? "visible opacity-100"
                  : "invisible pointer-events-none opacity-0"
              }`}
            >
              {tab.kind === "short" && about ? (
                <p className="max-w-[60ch] text-[17px] leading-[1.8] text-card-muted">
                  {about}
                </p>
              ) : null}

              {tab.kind === "experience" && expEntry ? (
                <div className="max-w-[60ch]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-mono text-[12px] tracking-wider text-label-muted uppercase">
                        {expEntry.role || expEntry.title}
                      </p>
                      <p className="mt-0.5 font-[family-name:var(--font-hero)] text-[18px] font-medium text-hero-ink">
                        {expEntry.company || expEntry.place}
                      </p>
                    </div>
                    {expDateRange ? (
                      <span className="font-mono text-[12px] text-label-muted">
                        {expDateRange}
                      </span>
                    ) : null}
                  </div>

                  <ul className="mt-4 space-y-2.5 text-[16px] leading-[1.7] text-card-muted">
                    {expBullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-emphasis"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {tab.kind === "background" ? (
                <ul className="flex max-w-[60ch] flex-col gap-4">
                  {education.map((item) => {
                    const years =
                      item.start && item.end
                        ? `${item.start} – ${item.end}`
                        : item.year;
                    const scoreStr = formatScoreText(item);

                    return (
                      <li key={`${item.title}-${item.place}`}>
                        <p className="font-[family-name:var(--font-hero)] text-[18px] font-normal text-hero-ink">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[16px] leading-[1.7] text-card-muted">
                          {item.institution || item.place}
                          {years ? (
                            <span className="font-mono text-[12px] text-label-muted">
                              {" "}
                              · {years}
                            </span>
                          ) : null}
                          {scoreStr ? (
                            <span className="font-mono text-[12px] text-label-muted">
                              {" "}
                              · {scoreStr}
                            </span>
                          ) : null}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
