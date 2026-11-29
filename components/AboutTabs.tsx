"use client";

import { useRef, useState } from "react";

type ExperienceItem = {
  title: string;
  place: string;
  note: string;
};

type EducationItem = {
  title: string;
  place: string;
  year: string;
};

type AboutTabsProps = {
  about?: string;
  experience: ExperienceItem[];
  education: EducationItem[];
};

type TabKey = "short" | "experience" | "background";

export function AboutTabs({ about, experience, education }: AboutTabsProps) {
  const tabs: { key: TabKey; label: string }[] = [];

  if (about && about.trim().length > 0) {
    tabs.push({ key: "short", label: "Short version" });
  }
  if (experience.length > 0) {
    tabs.push({ key: "experience", label: "Experience" });
  }
  if (education.length > 0) {
    tabs.push({ key: "background", label: "Background" });
  }

  const [activeKey, setActiveKey] = useState<TabKey>(tabs[0]?.key ?? "short");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  if (tabs.length === 0) {
    return null;
  }

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();

    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + delta + tabs.length) % tabs.length;
    setActiveKey(tabs[nextIndex].key);
    tabRefs.current[nextIndex]?.focus();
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
              className={`inline-flex min-h-10 items-center rounded-full border px-4 py-2 font-[family-name:var(--font-hero)] text-[13px] font-medium transition-colors duration-150 ${
                isSelected
                  ? "border-hero-ink bg-hero-ink text-paper"
                  : "border-card-line bg-paper text-nav-ink hover:border-hero-ink"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {tabs.map((tab) => {
          const isSelected = activeKey === tab.key;
          return (
            <div
              key={tab.key}
              id={`about-panel-${tab.key}`}
              role="tabpanel"
              aria-labelledby={`about-tab-${tab.key}`}
              hidden={!isSelected}
              className="motion-safe:transition-opacity motion-safe:duration-150"
            >
              {tab.key === "short" && about ? (
                <p className="max-w-[60ch] text-[17px] leading-[1.8] text-card-muted">
                  {about}
                </p>
              ) : null}

              {tab.key === "experience" ? (
                <ul className="flex max-w-[60ch] flex-col gap-5">
                  {experience.map((item) => (
                    <li key={`${item.title}-${item.place}`}>
                      <p className="font-[family-name:var(--font-hero)] text-[18px] font-normal text-hero-ink">
                        {item.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[12px] text-label-muted">
                        {item.place}
                      </p>
                      <p className="mt-2 text-[17px] leading-[1.8] text-card-muted">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : null}

              {tab.key === "background" ? (
                <ul className="flex max-w-[60ch] flex-col gap-4">
                  {education.map((item) => (
                    <li key={`${item.title}-${item.place}`}>
                      <p className="font-[family-name:var(--font-hero)] text-[18px] font-normal text-hero-ink">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[17px] leading-[1.8] text-card-muted">
                        {item.place}{" "}
                        <span className="font-mono text-[12px] text-label-muted">
                          · {item.year}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
