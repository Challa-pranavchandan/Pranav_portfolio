type TimelineEntry = {
  title: string;
  place: string;
  year: string;
};

type TimelineProps = {
  entries: TimelineEntry[];
};

export function Timeline({ entries }: TimelineProps) {
  return (
    <ol className="relative flex flex-col gap-6 pl-8 md:pl-0">
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[9px] w-0.5 bg-ink md:left-1/2 md:-translate-x-1/2"
      />

      {entries.map((entry, index) => {
        const isLeftOnDesktop = index % 2 === 0;

        return (
          <li
            key={`${entry.title}-${index}`}
            className="relative md:grid md:grid-cols-2 md:items-center md:gap-8"
          >
            <span
              aria-hidden="true"
              className="absolute top-5 -left-8 h-5 w-5 rounded-full border-2 border-ink bg-paper md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
            />

            <div
              className={
                isLeftOnDesktop
                  ? "md:col-start-1 md:pr-4"
                  : "md:col-start-2 md:pl-4"
              }
            >
              <div className="rounded-[var(--radius-card)] border-2 border-ink bg-paper p-4">
                <h3 className="text-base font-semibold text-ink">
                  {entry.title}
                </h3>
                <p className="mt-1 text-[14px] text-muted">{entry.place}</p>
                <p className="mt-1 text-[14px] text-muted">{entry.year}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

