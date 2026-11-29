type TimelineEntry = {
  title: string;
  place: string;
  year: string;
  current?: boolean;
};

type TimelineProps = {
  entries: TimelineEntry[];
};

export function Timeline({ entries }: TimelineProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <ol className="relative mt-16 flex flex-col gap-8 pl-7 lg:grid lg:grid-flow-col lg:auto-cols-fr lg:gap-6 lg:pl-0">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[5px] w-px bg-timeline-line lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full"
      />

      {entries.map((entry, index) => {
        const isCurrent = entry.current ?? index === entries.length - 1;

        return (
          <li
            key={`${entry.title}-${index}`}
            className="relative lg:pt-7"
          >
            {isCurrent ? (
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-7 h-3 w-3 rounded-full bg-hero-ink ring-4 ring-hero-ink/15 lg:top-[1px] lg:left-0"
              />
            ) : (
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[27px] h-2.5 w-2.5 rounded-full border-[1.5px] border-timeline-dot bg-hero-bg lg:top-[2px] lg:left-0"
              />
            )}

            <p className="font-mono text-[12px] text-label-muted">
              {entry.year}
            </p>
            <h3 className="mt-1.5 font-[family-name:var(--font-hero)] text-[15px] leading-snug font-medium text-hero-ink">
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
