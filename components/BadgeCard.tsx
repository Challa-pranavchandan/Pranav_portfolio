"use client";

import Image from "next/image";
import { PinIcon } from "@/components/icons";
import { Placeholder } from "@/components/Placeholder";
import { usePendulum } from "@/hooks/usePendulum";

type BadgeCardProps = {
  name: string;
  roles: string[];
  photo?: string;
  location?: string;
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function BadgeCard({ name, roles, photo, location }: BadgeCardProps) {
  const {
    containerRef,
    pivotRef,
    cardAssemblyRef,
    cardRef,
    lanyardRef,
    clipRef,
    sheenRef,
    shadowRef,
    reducedMotion,
    cardHandlers,
  } = usePendulum();

  const initials = getInitials(name);
  const roleLine = roles.slice(0, 2).join(" · ");

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center py-2 [perspective:1000px]"
    >
      <div ref={pivotRef} aria-hidden="true" className="h-0 w-0" />

      <div
        ref={cardAssemblyRef}
        className="flex origin-top flex-col items-center [backface-visibility:hidden] [transform-style:preserve-3d]"
      >
        <div aria-hidden="true" className="flex flex-col items-center">
          <div
            ref={lanyardRef}
            className="h-[60px] w-[28px] origin-top rounded-t-sm lg:h-[90px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #333333 0px, #333333 4px, #4a4a4a 4px, #4a4a4a 6px)",
            }}
          />
          <div
            ref={clipRef}
            className="z-10 -mb-3 h-5 w-10 origin-top rounded-md border border-card-line shadow-sm"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #e5e9ee 0%, #9aa3af 100%)",
            }}
          />
        </div>

        <div
          ref={cardRef}
          {...cardHandlers}
          className={`relative w-[260px] touch-pan-y overflow-hidden rounded-3xl border border-card-line bg-paper p-5 pt-6 shadow-[0_30px_60px_rgba(15,23,42,0.12)] lg:w-[290px] ${
            reducedMotion ? "" : "cursor-grab"
          }`.trim()}
        >
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 opacity-0"
            style={{
              background:
                "radial-gradient(circle 220px at var(--sheen-x, 50%) var(--sheen-y, 50%), rgba(255, 255, 255, 0.7), transparent 70%)",
            }}
          />

          <div className="flex items-center justify-between">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-hero-ink font-[family-name:var(--font-hero)] text-[11px] font-medium tracking-wider text-paper">
              {initials}
            </span>
            <span className="font-mono text-[10px] tracking-[0.15em] text-label-muted uppercase">
              PORTFOLIO · 2026
            </span>
          </div>

          <div className="relative mt-4 aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface">
            {photo ? (
              <Image
                src={photo}
                alt={`${name} portrait`}
                fill
                sizes="(min-width: 1024px) 250px, 220px"
                draggable={false}
                className="object-cover grayscale"
              />
            ) : (
              // TODO: add profile photo in content/profile.ts (linkedinCard.photo)
              <div aria-hidden="true" className="h-full w-full">
                <Placeholder label="" className="h-full w-full border-0 p-0" />
              </div>
            )}
          </div>

          <div className="mt-4">
            <p className="font-[family-name:var(--font-hero)] text-[22px] leading-tight font-normal text-hero-ink">
              {name}
            </p>
            {roleLine ? (
              <p className="mt-1 font-mono text-[11px] tracking-wider text-label-muted uppercase">
                {roleLine}
              </p>
            ) : null}
          </div>

          {location ? (
            <>
              <div className="my-3 border-t border-dotted border-card-line" />
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] text-label-muted uppercase">
                  BASED IN
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-hero-ink">
                  <PinIcon className="h-3.5 w-3.5 text-label-muted" />
                  {location}
                </span>
              </div>
            </>
          ) : (
            // TODO: add optional location field in content/profile.ts to display "BASED IN"
            <div className="my-3 border-t border-dotted border-card-line" />
          )}

          <div
            aria-hidden="true"
            className="mt-3 h-7 w-full opacity-85"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #333333 0px, #333333 2px, transparent 2px, transparent 4px, #333333 4px, #333333 7px, transparent 7px, transparent 9px, #333333 9px, #333333 10px, transparent 10px, transparent 14px)",
            }}
          />
        </div>
      </div>

      <div
        ref={shadowRef}
        aria-hidden="true"
        className="mt-6 h-5 w-48 rounded-full bg-hero-ink/20 blur-xl lg:w-56"
      />
    </div>
  );
}
