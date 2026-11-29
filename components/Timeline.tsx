"use client";

import { type CSSProperties, useEffect, useRef } from "react";

export type TimelineEntry = {
  title: string;
  place: string;
  year: string;
  current?: boolean;
};

type TimelineProps = {
  entries: TimelineEntry[];
};

export function Timeline({ entries }: TimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      return;
    }

    el.dataset.tlState = "ready";

    const observer = new IntersectionObserver(
      (obsEntries) => {
        if (obsEntries[0]?.isIntersecting) {
          requestAnimationFrame(() => {
            el.dataset.tlState = "in";
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  if (entries.length === 0) {
    return null;
  }

  return (
    <ol
      ref={listRef}
      className="relative mt-16 flex flex-col gap-8 pl-7 md:grid md:grid-flow-col md:auto-cols-fr md:gap-6 md:pl-0"
    >
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[5px] w-px bg-timeline-line md:top-[5px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-full"
      />

      {entries.map((entry, index) => {
        const isCurrent = entry.current ?? index === entries.length - 1;

        return (
          <li
            key={`${entry.title}-${index}`}
            style={{ "--tl-delay": `${index * 100}ms` } as CSSProperties}
            className="tl-item relative md:pt-7"
          >
            {isCurrent ? (
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[27px] h-2.5 w-2.5 rounded-full bg-hero-ink shadow-[0_0_0_6px_rgba(51,51,51,0.12)] md:top-[0px] md:left-0"
              />
            ) : (
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[27px] h-2.5 w-2.5 rounded-full border-[1.5px] border-timeline-dot bg-paper md:top-[0px] md:left-0"
              />
            )}

            {entry.year ? (
              <p className="font-mono text-[12px] text-label-muted">
                {entry.year}
              </p>
            ) : null}
            <h3
              className={`${entry.year ? "mt-1.5" : ""} font-[family-name:var(--font-hero)] text-[15px] leading-snug font-medium text-hero-ink`}
            >
              {entry.title}
            </h3>
            <p className="mt-1 text-[14px] leading-relaxed text-label-muted">
              {entry.place}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
