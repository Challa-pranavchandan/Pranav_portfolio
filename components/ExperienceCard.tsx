"use client";

import { type ReactNode, useId, useState } from "react";
import { PinIcon } from "@/components/icons";

type ExperienceCardProps = {
  index: number;
  role: string;
  company: string;
  location?: string;
  start?: string;
  end?: string;
  current?: boolean;
  logo?: string;
  bulletsCount: number;
  iconNode: ReactNode;
  firstBullet: ReactNode;
  extraBullets: ReactNode;
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDateLabel(raw?: string): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  const ym = trimmed.match(/^(\d{4})-(\d{2})$/);
  if (ym) {
    const monthIndex = Number(ym[2]) - 1;
    const monthName = MONTHS[monthIndex] ?? ym[2];
    return `${monthName} ${ym[1]}`;
  }
  return trimmed;
}

function parseYearMonth(raw?: string): { year: number; month: number } | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const ym = trimmed.match(/^(\d{4})-(\d{2})$/);
  if (ym) {
    return { year: Number(ym[1]), month: Number(ym[2]) };
  }
  const y = trimmed.match(/^(\d{4})$/);
  if (y) {
    return { year: Number(y[1]), month: 1 };
  }
  return null;
}

function computeDuration(start?: string, end?: string): string {
  const s = parseYearMonth(start);
  const e = parseYearMonth(end);
  if (!s || !e) return "";

  const totalMonths = Math.max(
    1,
    (e.year - s.year) * 12 + (e.month - s.month) + 1,
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years > 0 && months > 0) {
    return `${years} ${years === 1 ? "yr" : "yrs"} ${months} ${months === 1 ? "mo" : "mos"}`;
  }
  if (years > 0) {
    return `${years} ${years === 1 ? "yr" : "yrs"}`;
  }
  return `${months} ${months === 1 ? "mo" : "mos"}`;
}

function getInitials(company: string): string {
  const words = company.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
}

export function ExperienceCard({
  index,
  role,
  company,
  location,
  start,
  end,
  current,
  logo,
  bulletsCount,
  iconNode,
  firstBullet,
  extraBullets,
}: ExperienceCardProps) {
  const headingId = useId();
  const bulletsId = useId();
  const [expanded, setExpanded] = useState(bulletsCount <= 2);
  const [imgError, setImgError] = useState(false);

  const isCurrent = Boolean(current || (start && !end));
  const hasDates = Boolean(start?.trim() || end?.trim() || current);

  const startLabel = formatDateLabel(start);
  const endLabel = isCurrent && !end ? "Present" : formatDateLabel(end);
  const rangeText =
    startLabel && endLabel
      ? `${startLabel} – ${endLabel}`
      : startLabel || endLabel;

  const durationText = start && end ? computeDuration(start, end) : "";

  const initials = getInitials(company);

  return (
    <li className="grid grid-cols-[32px_minmax(0,1fr)] gap-4 md:grid-cols-[72px_minmax(0,1fr)] md:gap-6">
      <div
        aria-hidden="true"
        className="relative flex justify-center pt-4 md:pt-5"
      >
        <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-hero-ink text-paper ring-4 ring-paper md:h-12 md:w-12">
          <span className="flex h-3.5 w-3.5 items-center justify-center md:h-[22px] md:w-[22px]">
            {iconNode}
          </span>
        </span>
        <span className="absolute top-[43px] right-0 hidden h-px w-3 bg-timeline-line md:block" />
      </div>

      <article
        aria-labelledby={headingId}
        style={{ animationDelay: `${index * 100}ms` }}
        className={`exp-card-reveal exp-card-hover rounded-2xl border border-card-line bg-paper p-6 shadow-[0_12px_30px_rgba(15,23,42,0.06)] ${
          isCurrent ? "border-l-[3px] border-l-hero-ink" : ""
        }`}
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-card-line bg-hero-bg md:h-14 md:w-[72px]">
              {logo && !imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logo}
                  alt={`${company} logo`}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-contain p-2"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="font-[family-name:var(--font-hero)] text-[15px] font-semibold tracking-wide text-hero-ink md:text-[18px]"
                >
                  {initials}
                </span>
              )}
            </div>

            <div>
              <h3
                id={headingId}
                className="font-[family-name:var(--font-hero)] text-[20px] leading-snug font-medium text-hero-ink md:text-[22px]"
              >
                {role}
              </h3>
              <p className="text-[15px] text-label-muted">{company}</p>
            </div>
          </div>

          {hasDates ? (
            <div className="flex flex-col items-start md:ml-auto md:items-end md:text-right">
              <span className="inline-flex items-center gap-2 rounded-full bg-hero-pill px-3 py-1 font-mono text-[12px] text-hero-ink">
                {isCurrent ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#22A55B]"
                    />
                    <span>Now</span>
                    {rangeText ? (
                      <span
                        aria-hidden="true"
                        className="h-3 w-px bg-card-line"
                      />
                    ) : null}
                  </>
                ) : null}
                {rangeText ? <span>{rangeText}</span> : null}
              </span>
              {durationText ? (
                <span className="mt-1.5 font-mono text-[12px] text-label-muted">
                  {durationText}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {bulletsCount > 0 ? (
          <div className="mt-5">
            <ul className="space-y-2.5 text-[16px] leading-[1.7] text-card-muted">
              {firstBullet}
            </ul>

            {bulletsCount > 1 ? (
              <div
                id={bulletsId}
                data-expanded={expanded ? "true" : "false"}
                aria-hidden={!expanded}
                inert={!expanded || undefined}
                className="exp-bullets-collapse"
              >
                <div className="overflow-hidden">
                  <ul className="mt-2.5 space-y-2.5 text-[16px] leading-[1.7] text-card-muted">
                    {extraBullets}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-dashed border-card-line pt-4">
          <div className="flex min-w-0 items-center gap-1.5 text-[13px] font-medium text-label-muted">
            {location ? (
              <>
                <PinIcon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{location}</span>
                <span aria-hidden="true">·</span>
              </>
            ) : null}
            <span className="shrink-0">{bulletsCount} key points</span>
          </div>

          {bulletsCount > 1 ? (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={bulletsId}
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center rounded-full bg-hero-pill px-4 py-2 font-[family-name:var(--font-hero)] text-[13px] font-medium text-hero-ink transition-colors hover:bg-[#D9DEE5]"
            >
              {expanded ? "Show less ↖" : `+${bulletsCount - 1} more ↘`}
            </button>
          ) : null}
        </div>
      </article>
    </li>
  );
}
